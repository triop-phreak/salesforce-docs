---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ff1a74e34b1c260917cf44c6c4d4a3706329247312341c3b5920ac81693d4b6
title: Uso de licencias basadas en inicio de sesión
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9361692783efa3fda38e018903edebbb958e7f5251261eaa9587445cce333f8
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[Saltar al contenido principal](#main-content)

# Uso de licencias basadas en inicio de sesión

**Nota:** Esta vista solo está disponible para los administradores del servidor y del sitio cuando se activa Administración de licencias basadas en inicio de sesión en Tableau Server. Para obtener información sobre cómo acceder a las vistas administrativas, consulte [Vistas administrativas](https://help.tableau.com/current/server-linux/es-es/adminview.htm) .

La vista de uso de licencias basadas en inicio de sesión permite a los administradores del servidor ver el uso de la activación de este tipo de licencias en Tableau Cloud o Tableau Server. Esta vista le ayuda a gestionar las licencias de forma eficiente y a determinar si necesita más o menos. Esta vista le ayuda a responder a las siguientes preguntas:

- ¿Quién utiliza una licencia de Tableau Desktop o Tableau Prep Builder en mi empresa?
- ¿Se ha compartido o transferido un rol Creator?
- ¿Ha ocurrido alguna actividad de activación en un equipo en el que no se debiera?
- ¿En qué host se está usando la activación?
- ¿Qué función se asigna al usuario?
- ¿En qué producto de Tableau se usa la licencia?
- ¿En qué versión de Tableau se usa la licencia?
- ¿Se activó el rol Creator a través de Tableau Desktop o Tableau Prep Builder?
- ¿Se ha activado el puesto de Creator?
- ¿Cuántos espacios de Creator están en uso?
- ¿Cuántos espacios de Creator no están en uso?
- ¿Cuándo se usó por última vez un espacio de Creator?

![Ejemplo de un informe de uso de administración de licencias basada en inicio de sesión.](/tableau/current/es-es/server-linux/es-es/Img/lblm_usage_report.png)

Además de utilizar la vista administrativa de uso de licencias basadas en inicio de sesión, también puede acceder a los datos relacionados [`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor), [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) y [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor) en la base de datos PostgreSQL del grupo de trabajo del repositorio de Tableau Server. Antes de acceder a estos datos, debe [habilitar el acceso al repositorio de Tableau Server](https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

### Filtros

En la pantalla de informes, puede modificar el espacio de tiempo para mostrar cuándo se utilizaron los puestos por última vez, filtrar por acciones, filtrar por nombre de usuario y ordenar por columnas.

- **Intervalo de tiempo en días**. Introduzca el número de días para ver los datos de uso del cliente activado de Administración de licencias basadas en inicio de sesión. Puede ver los datos de los últimos 30 días, o ampliar este plazo hasta un máximo de 183 días.
- **(Todos)**. Aplicar todos los filtros a la vista.
- **Activadas** Mostrar usuarios Creator que se han activado mediante Administración de licencias basadas en inicio de sesión.
- **En uso**. Mostrar los usuarios Creator que se han activado mediante Administración de licencias basadas en inicio de sesión, cuyos puestos están en uso.
- **Último utilizado**. Mostrar cuándo se utilizó el cliente de Administración de licencias basadas en inicio de sesión por última vez.
- **Sin asignar**. Mostrar qué puestos de Creator activados de Administración de licencias basadas en inicio de sesión no están asignados actualmente.
- **Nombre de usuario**. Mostrar las activaciones de Administración de licencias basadas en inicio de sesión en uso por el usuario especificado.

Al situarse sobre la tarjeta del filtro, se muestra un icono de lista desplegable. Haga clic en el icono para especificar si la vista debe incluir datos que coincidan con el filtro (opción predeterminada) o excluir los datos que coincidan con el filtro:

![Un menú desplegable con dos opciones: Incluir valores y Excluir valores.](/tableau/current/es-es/server-linux/es-es/Img/filter_include_exclude.png)

## **¿Qué espacios de Creator se han utilizado en los últimos <nn> días?**

Esta parte del dashboard muestra una lista de tres tipos de licencias (Activadas, En uso y Sin asignar). Al situar el puntero sobre una marca Activada, En uso o Sin asignar, aparece información que incluye el usuario registrado para la copia de Tableau. Haga clic en el encabezado de una columna para ordenar la lista.

## **Qué espacios de Creator no se han usado en los últimos <nn> días**

Esta zona del dashboard muestra una lista de licencias que no se han usado durante el período de tiempo especificado. Una línea de tiempo muestra la fecha del último uso. Al situar el puntero sobre una marca de último uso se muestra información que incluye el usuario registrado de la copia de Tableau.