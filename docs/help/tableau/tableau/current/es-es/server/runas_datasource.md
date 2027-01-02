---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 810afcaac4c0373b1cb0f97d2666f01c4537557b9b593a43804e7951bf83334e
title: Configurar los ajustes de conexión de la fuente de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84800978fac18aba50de251072c6039b5575e41fda0469b16fef9926bc665b52
description: Configure data source connection settings for Windows-authenticated data.
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de conexión de la fuente de datos

Para autenticar automáticamente a los usuarios cuando el libro de trabajo al que acceden se conecta a una fuente de datos en tiempo real autenticada por Windows, configure la conexión de datos de Tableau con la opción Usar autenticación de Windows seleccionada:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Autenticación de Windows</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Nombre de usuario y contraseña</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Autentica con la cuenta de servicio Ejecutar como usuario del servidor</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Se solicita las credenciales de base de datos a cada usuario de Tableau Server</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/es-es/Img/auth1.png" style="text-align: left;" alt="Un cuadro de diálogo con campos vacíos para iniciar sesión en un Microsoft SQL Server para usarlo para la autenticación."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/es-es/Img/auth2.png" style="text-align: left;" alt="Un cuadro de diálogo con un nombre de usuario y una contraseña indicados para iniciar sesión en un Microsoft SQL Server para autenticarse."></td></tr></tbody></table>

Es importante comprender la manera en la que la cuenta de servicio Ejecutar como accede a los datos en nombre de los usuarios de su organización. En algunos casos, los usuarios pueden acceder inadvertidamente a datos para los que sus cuentas de usuario no tienen permiso explícito. Antes de permitir a los usuarios acceder a los datos con la cuenta de servicio Ejecutar como, consulte [Acceso a datos con la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_access.htm).