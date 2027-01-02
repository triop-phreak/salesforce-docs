---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c5fbac86936c72eefa6d214a783bfa0416f2509f67bc96aa7bb8cc149b312cc
title: Instalar Tableau Server en un clúster de dos nodos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b5c142a27e8c54f68f1166ca484792a1a4b526085b0a2fd491a4681ade7fcbf
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Saltar al contenido principal](#main-content)

# Instalar Tableau Server en un clúster de dos nodos

Al instalar Tableau Server en un clúster de dos nodos, puede instalar procesos del servidor en uno de los nodos o en los dos. Un clúster de dos nodos puede mejorar el rendimiento de Tableau Server, ya que el trabajo se distribuye entre varias máquinas.

Tenga en cuenta lo siguiente sobre los clústeres de dos nodos:

- Un clúster de dos nodos no proporciona conmutación tras error ni admite alta disponibilidad.
- No puede instalar más de una instancia del repositorio en un clúster de dos nodos. Además, el repositorio debe estar en el nodo inicial.

Si necesita una conmutación tras error o alta disponibilidad, o desea tener una segunda instancia del repositorio, debe instalar Tableau Server en un clúster de al menos tres equipos. En un clúster que incluye al menos tres nodos, puede configurar dos instancias del repositorio, lo que le permite tener la capacidad de conmutación tras error del clúster.