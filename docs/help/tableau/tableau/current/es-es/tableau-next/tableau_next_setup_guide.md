---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 036a6c7bc563e77a45f4b853bb18c66b59ee2bec3d1c90b5f1cd5f48f51b1810
title: Guía de configuración de Tableau Next
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20889f37f58dfca7bb4c58f5eefda900df13b22f2fe909005df4830efca6b248
description: Quickstart guide for setting up Tableau Next with no Salesforce experience.
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Guía de configuración de Tableau Next

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Esta es una guía de inicio rápido para la configuración de Tableau Next para alguien sin experiencia en Salesforce o que no ha creado una organización de Salesforce. Tableau Next es una plataforma de análisis flexible basada en Salesforce, integrada con una capa de datos unificada y una semántica de confianza, y Salesforce con Agentforce. Dado que Tableau Next utiliza el poder de Data Cloud y la IA para el análisis, debe configurarlos dentro de una organización de Salesforce antes de que usted y otros miembros de su equipo puedan usar Tableau Next.

**A quién va dirigida esta guía:** Esta guía asume que una persona guiará todos los pasos de configuración, actuando como administrador de Salesforce, arquitecto de Data Cloud y administrador de Tableau Next. Pero también puede optar por asignar estos roles a diferentes personas.

**Para qué sirve esta guía**: El objetivo de esta guía es guiar a una persona designada a través de los pasos **mínimos** requeridos para la configuración de Tableau Next. Si un paso no funciona o necesita más información, puede encontrar información conceptual y de tareas más detallada en los enlaces de ayuda de cada paso.

**Lo que no se incluye en esta guía:** Esta guía no incluye todos los pasos de planificación y configuración posibles al implementar una organización de Salesforce, Data Cloud, Semántica de Tableau o AI in Salesforce. Su [estrategia de implementación de Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_overview.htm&type=5) y [su estrategia de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5) requieren planificación para aprovecharlas al máximo.

Después de seguir estos pasos para comenzar a trabajar en Tableau Next, puede seguir los pasos de implementación de CRM adicionales que mejor se adapten a su negocio.

## ¿Y luego? Descripción general de todo el proceso:

1. **Activar su organización de Salesforce**
    
    1. Activar su organización de Salesforce
    2. Añadir usuarios
    3. Verificar que Data Cloud y Semántica de Tableau estén aprovisionados
    4. Crear un arquitecto de Data Cloud
    5. Crear un administrador de Tableau Next
2. **Configurar Data Cloud y habilitar Tableau Next**
    
    1. Añadir permisos de Data Cloud para los usuarios
    2. Habilitar los conectores de datos en Data Cloud
    3. Añadir permisos de Tableau Next para los usuarios
    4. Habilitar Tableau Next
3. Habilitar GenAI (recomendado)
    
    1. Configurar la IA generativa de Einstein
    2. Configurar la Capa de confianza de Einstein
    3. Activar la recopilación y el almacenamiento de datos de IA generativa de Einstein
    4. Habilitar Agentforce
4. Configurar Tableau Next (recomendado)

1. Configurar Agentforce for Analytics
2. Habilitar IA semántica

6. Tableau Next en Slack
    
    1. Habilitar integraciones de Slack
    2. Habilitar resúmenes de información de métricas
7. Añadir datos a Data Cloud (bonificación)
8. Añadir recursos a Tableau Next (bonificación)

¿Está a punto? Vamos a empezar.

## Otros artículos de esta sección