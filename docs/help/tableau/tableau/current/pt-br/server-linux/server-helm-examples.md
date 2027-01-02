---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6d592cc28c7a15f095db28e4f63268b43444f4ff8758120d9faf27123dbf9b4
title: Exemplos do Helm Chart
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c247f14ff2121a50dae8752bcd8bbb389eafc66711a983d5c874315b0f4f0d5f
description: "Importante: esta documentação pressupõe um conhecimento do Helm e de Helm Charts e não tenta fornecer exemplos prescritivos detalhados"
---
[Pular para o conteúdo principal](#main-content)

# Tableau Server Helm Chart - Exemplos

**Importante**: esta documentação pressupõe um conhecimento do Helm e de Helm Charts e não tenta fornecer exemplos prescritivos detalhados. Ele foi criado para clientes que estão familiarizados com o Tableau Server e com o Helm e Helm Charts.

## Introdução

Este documento fornece exemplos para implantação do Tableau Server usando um Helm Chart em várias configurações e cenários.

## Download e distribuição do Helm Chart

Os Helm Charts serão enviados como parte da ferramenta de configuração Tableau Server em um contêiner (`tableau-server-container-setup-tool-<version>.tar.gz`) e pode ser baixado na página [Download do Tableau Server](http://tableau.com/pt-br/support/releases/server/latest).

Após a extração, os arquivos dos Helm Charts necessários ficam em `helm/tableau` .

## Exemplo 1: um único nó com o NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## Exemplo 2: múltiplos nós com o Load Balancer (três trabalhadores)

Para implantações com múltiplos nós, use `worker.replicaCount ≥ 1`, no qual o número é a quantidade de trabalhadores. O exemplo abaixo usa três trabalhadores.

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

### Exemplo 3: produção com Ingress e TLS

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

## Recursos adicionais

- [Tableau Server Helm Chart - Visão geral](https://help.tableau.com/current/server-linux/pt-br/server-in-container_helm-chart.htm)
- [Tableau Server Helm Chart - Pré-requisitos](https://help.tableau.com/current/server-linux/pt-br/server-helm-prerequisites.htm)
- [Tableau Server Helm Chart - Implantação](https://help.tableau.com/current/server-linux/pt-br/server-helm-deploy.htm)
- [Tableau Server Helm Chart - Solução de problemas](https://help.tableau.com/current/server-linux/pt-br/server-helm-troubleshooting.htm)
- [Tableau Server Helm Chart - Exemplos](#)
- [Documentação do Tableau Server](https://help.tableau.com/current/server-linux/en-us/)