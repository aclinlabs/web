import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import NosotrosContent from "./NosotrosContent";

// El numero de sucursales se cuenta en cada visita, asi sigue al panel de admin.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Nosotros – Aclin Laboratorio Clínico" };

export default async function NosotrosPage() {
  const totalSucursales = await prisma.sucursal.count({ where: { activa: true } });
  return <NosotrosContent totalSucursales={totalSucursales} />;
}
