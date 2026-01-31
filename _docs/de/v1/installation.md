---
title: Installation
description: So installieren und konfigurieren Sie das Projekt
---

# Installation

Diese Anleitung führt Sie durch die Installation und Konfiguration des Projekts.

## Voraussetzungen

Stellen Sie vor dem Start sicher, dass Sie Folgendes installiert haben:

- Node.js 18.x oder neuer
- npm oder yarn Paketmanager
- Git

## Installationsschritte

### 1. Repository Klonen

```bash
git clone https://github.com/yourusername/project.git
cd project
```

### 2. Abhängigkeiten Installieren

Mit npm:

```bash
npm install
```

Mit yarn:

```bash
yarn install
```

### 3. Umgebung Konfigurieren

Kopieren Sie die Beispiel-Umgebungsdatei:

```bash
cp .env.example .env
```

Bearbeiten Sie die `.env`-Datei mit Ihrer Konfiguration:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Meine Dokumentation
```

### 4. Entwicklungsserver Ausführen

```bash
npm run dev
```

Die Anwendung wird unter `http://localhost:3000` verfügbar sein.

## Docker-Installation

Für ein containerisiertes Setup:

```bash
docker-compose up --build
```

## Überprüfung

Um die Installation zu überprüfen:

1. Öffnen Sie Ihren Browser unter `http://localhost:3000`
2. Sie sollten die Dokumentations-Startseite sehen
3. Versuchen Sie, zwischen Seiten zu navigieren
4. Testen Sie die Suchfunktionalität

## Nächste Schritte

- Konfigurieren Sie Ihre [Einstellungen](settings)
- Lernen Sie über [Grundkonzepte](core-concepts)
