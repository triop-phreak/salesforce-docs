---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb7cec5a49ae5969e04fd220e84d377bc3f8d437af1057727351c8234988124e
title: Eliminar grupos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 620e87e0a1834647b9ff608fcab25bd0225d6b7e7e585ac30b0e9260093f3449
description: Delete groups on a Tableau site and understand the effects on users.
---
[Saltar al contenido principal](#main-content)

# Eliminar grupos

Puede eliminar cualquier grupo (salvo el grupo Todos los usuarios). Al eliminar un grupo, se quitan los usuarios del grupo, pero no se eliminan del sitio.

1. Inicie sesión en el de Tableau Cloud como administrador del sitio.
2. En el panel de navegación de la izquierda, haga clic en Grupos.
3. En la página Grupos, seleccione uno o más grupos que desee eliminar.
4. Seleccione Acciones > Eliminar.
    
    ![Página de grupos que muestra dos grupos seleccionados y la acción Eliminar grupo resaltada.](/tableau/next/es-es/online/es-es/Img/groups6.png)

## Efectos de eliminar grupos

### Grupos con acceso bajo demanda

A partir de octubre de 2023, algunos sitios podrán habilitar la capacidad de acceso bajo demanda para grupos. Cuando elimina uno o más grupos con la capacidad de acceso bajo demanda habilitada, cualquier contenido insertado de Tableau al que pudieran acceder los usuarios no aprovisionados en su sitio ya no podrá acceder al contenido.

### Grupos en conjuntos de grupos

A partir de las versiones de junio de 2024 (Tableau 2024.2), se pueden agregar grupos a conjuntos de grupos. Cuando los permisos de contenido dependen de un conjunto de grupos, las capacidades de contenido se evalúan cuando los usuarios pertenecen a todos los grupos del conjunto de grupos. Si se elimina un grupo que pertenece a un conjunto de grupos, se puede cambiar el acceso de los usuarios al contenido de Tableau cuando los permisos de contenido dependen del conjunto de grupos.