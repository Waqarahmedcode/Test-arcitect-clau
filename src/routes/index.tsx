import { createFileRoute } from "@tanstack/react-router";
import { VeniceApp } from "@/components/venice/app";

export const Route = createFileRoute("/")({ component: VeniceApp });
