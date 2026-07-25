"use client";

import { useEffect, useState } from "react";

type Indicators = {
  uf?: number;
  utm?: number;
  dolar?: number;
};

type WeatherInfo = {
  city?: string;
  temp?: number;
  code?: number;
};

function weatherIcon(code?: number) {
  if (code === undefined) return null;
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌡️";
}

function formatCLP(n?: number) {
  if (n === undefined) return null;
  return n.toLocaleString("es-CL", { maximumFractionDigits: 0 });
}

export default function InfoBar() {
  const [indicators, setIndicators] = useState<Indicators>({});
  const [weather, setWeather] = useState<WeatherInfo>({});
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("https://mindicador.cl/api")
      .then((r) => r.json())
      .then((data) =>
        setIndicators({
          uf: data?.uf?.valor,
          utm: data?.utm?.valor,
          dolar: data?.dolar?.valor,
        })
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("https://ipwho.is/")
      .then((r) => r.json())
      .then((geo) => {
        if (!geo?.success || !geo?.latitude) return;
        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}&current_weather=true`
        )
          .then((r) => r.json())
          .then((w) =>
            setWeather({
              city: geo.city,
              temp: w?.current_weather?.temperature,
              code: w?.current_weather?.weathercode,
            })
          )
          .catch(() => {});
      })
      .catch(() => {});
  }, []);

  const dateLabel = now
    ? now
        .toLocaleDateString("es-CL", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
        .replace(/^\w/, (c) => c.toUpperCase())
    : null;
  const timeLabel = now
    ? now.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })
    : null;

  const items: string[] = [];
  if (indicators.uf) items.push(`UF $${formatCLP(indicators.uf)}`);
  if (indicators.utm) items.push(`UTM $${formatCLP(indicators.utm)}`);
  if (indicators.dolar) items.push(`Dólar $${formatCLP(indicators.dolar)}`);
  if (weather.temp !== undefined) {
    items.push(
      `${weatherIcon(weather.code) ?? ""} ${weather.city ? weather.city + " " : ""}${Math.round(weather.temp)}°C`
    );
  }
  if (dateLabel && timeLabel) items.push(`${dateLabel}, ${timeLabel} hrs`);

  if (items.length === 0) return null;

  return (
    <div className="border-t border-white/10 bg-navy-deep/40">
      <div className="container-page py-2.5 overflow-x-auto">
        <div className="flex items-center gap-x-4 gap-y-1 flex-wrap text-[11px] text-white/40 font-mono whitespace-nowrap">
          <span className="text-white/25 uppercase tracking-wider hidden sm:inline">Centro de Información</span>
          {items.map((it, i) => (
            <span key={i} className="flex items-center gap-x-4">
              {i > 0 && <span className="text-white/15">·</span>}
              {it}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
