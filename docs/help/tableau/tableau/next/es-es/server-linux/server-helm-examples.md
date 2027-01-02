---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 090fda5a3a9d04592d8f5c46c764f1ff5320a6f659885b5612decbc7c3c0c3a9
title: Ejemplos de gráficos de Helm
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 479c5a082aef0a4f0befcfe6b41d0de1e29ab3b7637b56e471edafd7d0a17524
description: "Importante: Esta documentación asume un conocimiento de Helm y los gráficos de Helm y no intenta proporcionar ejemplos detallados y prescriptivos"
---
[Saltar al contenido principal](#main-content)

# Gráfico de Helm de Tableau Server: ejemplos

**Importante**: Esta documentación asume un conocimiento de Helm y los gráficos de Helm y no intenta proporcionar ejemplos detallados y prescriptivos. Está diseñado para clientes que están familiarizados con Tableau Server y Helm y con los gráficos de Helm.

## Introducción

Este documento proporciona ejemplos para implementar Tableau Server usando un gráfico de Helm en varias configuraciones y escenarios.

## Descarga y distribución de gráficos de Helm

Los gráficos de Helm se enviarán como parte de la herramienta de configuración de Tableau Server en un contenedor (`tableau-server-container-setup-tool-<version>.tar.gz`) y se puede descargar desde la página [Descargar Tableau Server](http://tableau.com/es-es/support/releases/server/latest).

Después de la extracción, los archivos de gráfico de Helm necesarios se encuentran en el directorio `helm/tableau`.

## Ejemplo 1: nodo único con NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Ejemplo 2: varios nodos con LoadBalancer (tres trabajadores)

Para implementaciones de varios nodos, utilice `worker.replicaCount ≥ 1` donde el número es el recuento de trabajadores. En el ejemplo siguiente se utilizan tres trabajadores.

deploymentMode: "multinode"  
primary:  
  replicaCount: 1  
worker:  
  replicaCount: 3  
service:  
  primary:  
    type: LoadBalancer  
persistence:  
  bootstrap:  
    enabled: true  
    accessMode: ReadWriteMany  
secrets:  
  licenseKey: "YOUR-LICENSE-KEY"

### Ejemplo 3: Producción con Ingress y TLS

deploymentMode: "single"  
ingress:  
  enabled: true  
  className: "nginx"  
  hosts:  
    - host: tableau.company.com  
      paths:  
        - path: /  
          pathType: Prefix  
  tls:  
    - secretName: tableau-tls  
      hosts:  
        - tableau.company.com  
service:  
  primary:  
    type: ClusterIP  
persistence:  
  storageClass: "fast-ssd"  
  size: 500Gi  
primary:  
  resources:  
    limits:  
      cpu: "8"  
      memory: "16Gi"  
    requests:  
      cpu: "4"  
      memory: "8Gi"

## Recursos adicionales

- [Gráfico de Helm de Tableau Server: descripción general](https://help.tableau.com/v0.0/server-linux/es-es/server-in-container_helm-chart.htm)
- [Gráfico de Helm de Tableau Server: requisitos previos](https://help.tableau.com/v0.0/server-linux/es-es/server-helm-prerequisites.htm)
- [Gráfico de Helm de Tableau Server: Implementar](https://help.tableau.com/v0.0/server-linux/es-es/server-helm-deploy.htm)
- [Gráfico de Helm de Tableau Server: solución de problemas](https://help.tableau.com/v0.0/server-linux/es-es/server-helm-troubleshooting.htm)
- [Gráfico de Helm de Tableau Server: ejemplos](#)
- [Documentación de Tableau Server](https://help.tableau.com/current/server-linux/es-es/)