---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8979a882978e73fc93345df5d7b7d657b94eb6ebf841530c3e2c132855ed0e7
title: Implementación de Tableau Desktop y Tableau Prep Builder
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e70139bd96ac0d5f7aa98de83512317d4069151db3fd58755a8b1c342af2c3c
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Saltar al contenido principal](#main-content)

# Implementación de Tableau Desktop y Tableau Prep Builder

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Los administradores deben distribuir e instalar [Tableau Desktop y Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm) para los usuarios con licencia Tableau Creator.Si decide crear un archivo de instalación empaquetado, puede personalizar la instalación y no incluir mensajes para el usuario final durante el proceso de instalación.Al instalar Tableau Desktop o Tableau Prep Builder en una computadora Windows o Mac, se instalan los controladores de conexión de base de datos predeterminados.Para ver la lista completa de controladores predeterminados, consulte [Antes de instalar](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_intro.htm).Si prefiere no instalar todos o algunos de estos controladores, puede personalizar la lista desde el panel Personalizar del programa de instalación de Tableau Desktop.Si se necesitan [controladores adicionales](http://tableau.com/es-es/support/drivers) más allá de los predeterminados, deberá instalarlos en cada equipo.

La compatibilidad con escritorios virtuales le brinda la posibilidad de optimizar las instalaciones de Tableau en escritorios virtuales no persistentes o en equipos que se rediseñan con frecuencia.Con la compatibilidad con escritorios virtuales habilitada, las claves de producto de licencia de Tableau o la administración de licencias basada en inicio de sesión se desactivan automáticamente después de un período predeterminado si Tableau Desktop o Tableau Prep Builder no pueden conectarse a un servicio alojado en Tableau que confirme la validez de la licencia.Esto significa que no necesita actualizar o desactivar claves cuando usa las claves de producto de licencia de Tableau o la administración de licencias basada en inicio de sesión.En las versiones de Tableau Desktop que se usan claves de producto de licencia de Tableau, se debe conectar periódicamente a Internet.Es necesario establecer una comunicación entre el escritorio virtual de administración de licencias basada en inicio de sesión y Tableau Server.Para obtener más información, consulte [Configurar la compatibilidad del escritorio virtual](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_license_deactivate.htm).

PRÁCTICA RECOMENDADA:

Se recomienda utilizar la administración de licencias basada en inicio de sesión para reducir al máximo los errores de activación, mejorar la experiencia con escritorios virtuales y eliminar la necesidad de administrar claves de producto.  

Al usar la administración de licencias basada en inicio de sesión, es posible ver el uso de Tableau Desktop en Tableau Server con una vista administrativa predeterminada.Si usa claves de producto, es posible instalar y configurar la generación de informes de licencias de Tableau Desktop. Para hacerlo, primero siga las instrucciones para [configurar la generación de informes de licencias de Tableau Desktop](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_reporting_admin.htm) y, luego, realice la configuración del servidor como se describe en la sección de seguimiento de licencias.