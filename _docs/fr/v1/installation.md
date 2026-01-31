---
title: Installation
description: Comment installer et configurer le projet
---

# Installation

Ce guide vous guidera à travers l'installation et la configuration du projet.

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- Node.js 18.x ou ultérieur
- gestionnaire de paquets npm ou yarn
- Git

## Étapes d'Installation

### 1. Cloner le Dépôt

```bash
git clone https://github.com/yourusername/project.git
cd project
```

### 2. Installer les Dépendances

Avec npm :

```bash
npm install
```

Avec yarn :

```bash
yarn install
```

### 3. Configurer l'Environnement

Copiez le fichier d'environnement d'exemple :

```bash
cp .env.example .env
```

Éditez le fichier `.env` avec votre configuration :

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Ma Documentation
```

### 4. Exécuter le Serveur de Développement

```bash
npm run dev
```

L'application sera disponible à `http://localhost:3000`.

## Installation Docker

Pour une configuration conteneurisée :

```bash
docker-compose up --build
```

## Vérification

Pour vérifier l'installation :

1. Ouvrez votre navigateur à `http://localhost:3000`
2. Vous devriez voir la page d'accueil de la documentation
3. Essayez de naviguer entre les pages
4. Testez la fonctionnalité de recherche

## Prochaines Étapes

- Configurez vos [Paramètres](settings)
- Apprenez les [Concepts de Base](core-concepts)
