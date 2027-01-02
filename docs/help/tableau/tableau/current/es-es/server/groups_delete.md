---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bb466fdc7618af8b7c0d02fa81d669376e9db62005c56ec16d38bf2c29ef933
title: Eliminar grupos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/groups_delete.md
canonical_url: https://help.tableau.com/current/server/es-es/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0900bebe96c890c5ec59197cbacdbae49dea37a3f9aff2979c353450949493d
description: Delete groups on a Tableau site and understand the effects on users.
---
[Saltar al contenido principal](#main-content)

# Eliminar grupos

Puede eliminar cualquier grupo del servidor (salvo el grupo Todos los usuarios). Al eliminar un grupo, se quitan los usuarios del grupo, pero no se eliminan del servidor.

1. Inicie sesión en el sitio de Tableau Server como un administrador.
2. En el panel de navegación de la izquierda, haga clic en Grupos.
3. En la página Grupos, seleccione uno o más grupos que desee eliminar.
4. Seleccione Acciones > Eliminar.
    
    ![Página de grupos que muestra dos grupos seleccionados y la acción Eliminar grupo resaltada.](/tableau/current/es-es/server/es-es/Img/groups6.png)

## Efectos de eliminar grupos

### Grupos en conjuntos de grupos

A partir de las versiones de Tableau Server 2024.2), se pueden agregar grupos a conjuntos de grupos. Cuando los permisos de contenido dependen de un conjunto de grupos, las capacidades de contenido se evalúan cuando los usuarios pertenecen a todos los grupos del conjunto de grupos. Si se elimina un grupo que pertenece a un conjunto de grupos, se puede cambiar el acceso de los usuarios al contenido de Tableau cuando los permisos de contenido dependen del conjunto de grupos.