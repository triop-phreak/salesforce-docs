---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 912ee18579ee9895f2fc73b81a6fea645443082cf1d56bf17aa7e1478b9fa1ea
title: Configurar conexiones con extensiones de análisis
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9ae72656708fa826265249967f94d8ca2e950aff9119f4c6b1becc61d14294a
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Configurar conexiones con extensiones de análisis

Tableau admite un conjunto de funciones que sus usuarios pueden utilizar para pasar expresiones a extensiones de análisis de cara a la integración con R, Python y Einstein Discovery.

**Nota**: Puede usar scripts R y Python para realizar operaciones de limpieza complejas en sus flujos de Tableau Prep, pero la configuración y la funcionalidad admitidas pueden ser diferentes. Para obtener más información, consulte [Usar scripts de R y Python en su flujo](https://help.tableau.com/current/prep/es-es/prep_scripts.htm) en la ayuda de Tableau Prep.

Este tema describe cómo configurar sitios en Tableau Server con extensiones de análisis.

Ya que Tableau Server proporciona un mecanismo de autenticación, puede ser más seguro exponer la funcionalidad de extensiones de análisis a los usuarios mediante Tableau Server que en Tableau Desktop.

Para obtener más información sobre los escenarios de usuario y configuración de Tableau Desktop o Tableau Cloud, consulte [Pasar expresiones a extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm), en _Ayuda de Tableau Desktop y de la creación web_.

Los pasos de configuración en este artículo son específicos de los libros de trabajo. Para obtener información sobre cómo puede usar scripts R y Python para incorporar datos de modelado predictivo en su flujo, consulte [Utilice scripts R y Python en su flujo](https://help.tableau.com/current/prep/es-es/prep_scripts.htm) en _Ayuda de Tableau Prep_.

## SSL del servidor

Para configurar SSL para extensiones de análisis, debe instalar un certificado válido en el equipo que ejecuta Tableau Server. El equipo que ejecuta Tableau Server debe confiar en el certificado. El campo Asunto del certificado o una de las entradas de SAN deben coincidir exactamente con el URI de la configuración del servicio de extensiones de análisis.

## Habilitar extensiones de análisis

Antes de configurar las extensiones, debe habilitar las extensiones de análisis en todo el servidor.

1. [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm).
    - Si solo tiene un único sitio (predeterminado) en el servidor, haga clic en Configuración y, a continuación, vaya al paso 2.
    - Si tiene varios sitios en el servidor:
        1. En Todos los sitios, haga clic en Administrar todos los sitios.
        2. Haga clic en la pestaña Extensiones.
2. Desplácese hasta Extensiones de análisis, seleccione Habilitar extensiones de análisis y, a continuación, haga clic en Guardar.
    
    ![Opciones de extensiones de análisis que se muestran con la casilla de verificación Habilitar extensiones de análisis seleccionada.](/tableau/current/es-es/server-linux/es-es/Img/analytics-extension-server.png)

## Configuración de extensiones de análisis

1. [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm).
2. En la página Configuración, haga clic en la pestaña Extensiones y, a continuación, vaya a Extensiones de análisis. En implementaciones de varios sitios de Tableau Server, vaya al sitio donde desea configurar extensiones de análisis y, a continuación, haga clic en Configuración\>Extensiones.
3. **Solo implementaciones en varios sitios**: debe habilitar las Extensiones de análisis en cada sitio. En Extensiones de análisis, seleccione Habilitar extensiones de análisis en el sitio.
4. En Extensiones de análisis, haga clic en Crear nueva conexión.
5. En el cuadro de diálogo Nueva conexión, haga clic en el tipo de conexión que desea agregar y, después, indique los ajustes de configuración para su servicio de análisis:
    
    ![Se muestra el cuadro de diálogo Nueva conexión con cuatro opciones para seleccionar el tipo de conexión: TabPy, Einstein Discovery, RServe y API de extensiones de análisis.](/tableau/current/es-es/server-linux/es-es/Img/analytics-extension-site-cx-type.png)
6. Las opciones que debe configurar dependen del tipo de conexión que elija:
    
    - Para las conexiones de Einstein Discovery, haga clic en Habilitar.
    - Para las conexiones de la API de Extensiones de análisis, TabPy y Rserve, escriba la siguiente información:
        - Nombre de la conexión (obligatorio): especifique el tipo de servidor al que se está conectando. RSERVE admite conexiones a R a través del paquete Rserve. TABPY admite conexiones a Python a través de TabPy o a otras extensiones de análisis.
        - Requerir SSL (recomendado): seleccione esta opción para cifrar la conexión al servicio de análisis. Si especifica una dirección URL `HTTPS` en el campo Hostname, debe seleccionar esta opción.
        - Hostname (obligatorio): especifique el nombre del equipo o URL donde se ejecuta el servicio de análisis. Este campo diferencia entre mayúsculas y minúsculas.
        - Puerto (obligatorio): especifique el puerto del servicio.
        - Iniciar sesión con nombre de usuario y contraseña (recomendado): seleccione esta opción para especificar el nombre de usuario y la contraseña que se utilizan para autenticarse en el servicio de análisis.
    
    **Importante:** A partir de la versión 2026.3.0, las nuevas conexiones de Rserve se establecen de forma predeterminada en HTTP en lugar de TCP.Todavía puede configurar conexiones Rserve a través de TCP y, aunque actualmente no hay ninguna fecha de obsolescencia para las conexiones TCP, estas _acabarán_ quedando obsoletas con el tiempo.
    
    Una vez que quede obsoleto, todas las conexiones a Rserve requerirán HTTP.Le recomendamos que migre sus conexiones TCP de Rserve existentes a HTTP antes de su obsolescencia.Si hace esto ahora, no necesitará realizar ningún cambio adicional una vez que Rserve TCP esté completamente obsoleto.Para obtener más información sobre cómo cambiar una conexión de Rserve existente de TCP a HTTP, consulte
7. Haga clic en Crear.

### Editar o eliminar una conexión de extensión de análisis

Para editar o eliminar una configuración, vaya a Extensiones de análisis en la pestaña Extensiones del sitio.

![Editar y eliminar iconos resaltados en las opciones de extensiones de análisis.](/tableau/current/es-es/server-linux/es-es/Img/analytics-extension-edit-delete.png)

Haga clic en el icono Editar o Eliminar y siga las indicaciones para cambiar la configuración.

## Necesidad del cliente: Cadena de certificados intermedios para el servicio externo de Rserve

Debe instalar una cadena de certificados completa en los equipos de Tableau Desktop (Windows y Mac) que se conecten externamente a Rserve a través de Tableau Server. Este requisito se debe a cómo Rserve gestiona el establecimiento de conexiones seguras.

No basta con importar un certificado raíz en Tableau Desktop, sino que hay que importar toda la cadena de certificados en el equipo del cliente.

## Errores de script

Tableau no puede verificar que los libros de trabajo que usan una extensión de análisis se representarán correctamente en Tableau Server. Pueden existir escenarios en los que una biblioteca estadística requerida esté disponible en el equipo de un usuario pero no en la instancia de la extensión de análisis que Tableau Server está usando.

Se mostrará una advertencia al publicar un libro de trabajo si contiene vistas que usan una extensión de análisis.

Esta hoja de trabajo contiene scripts de servicios externos que no se pueden ver en la plataforma objetivo hasta que el administrador configure una conexión de servicio externo.

## Determinar el uso de extensiones de análisis

A partir de la versión 2021.2, las configuraciones de las extensiones de análisis se asignan a nivel de libro de trabajo. Esto permite a los administradores usar vistas personalizadas para consultar el repositorio de Tableau y determinar qué libros de trabajo están usando qué extensiones y con qué frecuencia se usan.

Para hacer esto, debe unir la tabla de conexiones del libro de trabajo a las tablas que muestran el uso del libro de trabajo. Para obtener detalles sobre la creación y el uso de vistas administrativas personalizadas, consulte [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm) y [Creación de vistas administrativas personalizadas](https://help.tableau.com/current/server-linux/es-es/adminview_postgres.htm).

## Otros artículos de esta sección