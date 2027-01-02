---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ced8f061529bf6e26df71d9b2a762ab2205d6d50c0ee9a83fb38aa2628f07fc9
title: Eliminar grupos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 833fa942b581290c7bb9111fff01224b8817efc34ea7d160ec3234943e6adcc2
description: Delete groups on a Tableau site and understand the effects on users.
---
[Saltar al contenido principal](#main-content)

# Eliminar grupos

Puede eliminar cualquier grupo del servidor (salvo el grupo Todos los usuarios). Al eliminar un grupo, se quitan los usuarios del grupo, pero no se eliminan del servidor.

1. Inicie sesión en el sitio de Tableau Server como un administrador.
2. En el panel de navegación de la izquierda, haga clic en Grupos.
3. En la página Grupos, seleccione uno o más grupos que desee eliminar.
4. Seleccione Acciones > Eliminar.
    
    ![Página de grupos que muestra dos grupos seleccionados y la acción Eliminar grupo resaltada.](/tableau/current/es-es/server-linux/es-es/Img/groups6.png)

## Efectos de eliminar grupos

### Grupos en conjuntos de grupos

A partir de las versiones de Tableau Server 2024.2), se pueden agregar grupos a conjuntos de grupos. Cuando los permisos de contenido dependen de un conjunto de grupos, las capacidades de contenido se evalúan cuando los usuarios pertenecen a todos los grupos del conjunto de grupos. Si se elimina un grupo que pertenece a un conjunto de grupos, se puede cambiar el acceso de los usuarios al contenido de Tableau cuando los permisos de contenido dependen del conjunto de grupos.