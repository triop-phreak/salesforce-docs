---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 915dfcc818acd91012e78696ffd27b2881534ec11ad4a4f2c3cf52bd7a521f27
title: Caducidad de licencias de Tableau Desktop
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89936efc048255fe76bcdfc4e506a5f41f9f8809c45a27b8bf2564cbabef75aa
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Saltar al contenido principal](#main-content)

# Caducidad de licencias de Tableau Desktop

**Nota:** esta vista solo está disponible para los administradores del servidor.Para obtener acceso a las vistas del servidor en implementaciones de varios sitios, haga clic en el menú Sitio y seleccione **Administrar todos los sitios**.Para obtener información sobre cómo acceder a las vistas administrativas, consulte [Vistas administrativas](https://help.tableau.com/current/server-linux/es-es/adminview.htm) .

La vista de expiración de licencias de Tableau Desktop proporciona a los administradores de servidor información sobre qué licencias de Tableau Desktop de su organización han expirado o necesitan renovación de mantenimiento.Puede ayudarle a gestionar las licencias de forma eficiente.Esta vista le ayuda a responder a las siguientes preguntas:

- ¿Qué licencias de duración determinada han expirado?
- ¿De qué licencias permanentes ha expirado el mantenimiento?
- ¿De qué licencias permanentes hay que renovar próximamente el mantenimiento?

Para renovar una licencia u obtener información adicional sobre renovaciones, vea [Cómo renovar las licencias de Tableau](https://www.tableau.com/es-es/support/renew).

**Nota:** Para poder obtener datos sobre las licencias, todas las copias de Tableau Desktop deben estar configuradas para enviar datos a Tableau Server.Esta configuración se puede realizar en el momento de la instalación, mediante scripts o un software de terceros para instalar y configurar Tableau.Para obtener más información, consulte [Configurar la generación de informes de licencias de Tableau Desktop](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_reporting_admin.htm).  
  
Para ver los datos de la licencia, la generación de informes de licencias de Tableau Desktop debe estar habilitada en Tableau Server.Consulte [Habilitar y configurar la generación de informes de licencias de Tableau Desktop](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_reporting_admin.htm#enable).

Filtros:

- **Claves de producto**: escriba una cadena para filtrar el dashboard para que solo se muestren las licencias que contengan la cadena.Por ejemplo, para ver solo licencias que comienzan con TDTD, escriba TDTD y pulse Volver para filtrar la vista.Haga clic en la "x" después de la cadena para restablecer el filtro.
- **Departamento**: use este filtro para controlar para qué departamentos debe mostrar licencias el dashboard.El filtro se rellena en función de los valores de Departamento usados al registrar las copias de Tableau Desktop.
- **Duración**: use este filtro para controlar el tiempo durante el que el dashboard muestra información.

La vista incluye las siguientes tablas, a las que afectan los filtros que ajuste en la parte superior de la vista:

- Claves para las que ha expirado el mantenimiento: esta tabla muestra las claves de producto para las que ha expirado el mantenimiento, con una línea vertical indicando el punto en el que termina el plazo de seis meses para renovar el mantenimiento.Si el mantenimiento de una clave permanece en estado expirado durante más de seis meses, deberá comprar una clave nueva para obtener soporte o actualizaciones.
- **Licencias de duración determinada que han expirado**: aquí se muestran las claves expiradas de productos de duración determinada.
- Programación de mantenimiento de mis claves: aquí se muestran las claves y el estado del mantenimiento.