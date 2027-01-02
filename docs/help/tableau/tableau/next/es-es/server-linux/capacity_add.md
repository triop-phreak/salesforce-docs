---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9d51423bd0d3db059b5004c20ff5d85e40b9d65e7733101b1d8f71ba6a76b67
title: Añadir capacidad a Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/capacity_add.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 125f1c994371968ec8a9c12fd0f33cef4653abadb805d2e6e7e97a3451601190
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Saltar al contenido principal](#main-content)

# Añadir capacidad a Tableau Server

Puede que necesite añadir más capacidad a su instalación de Tableau Server para poder aumentar el número de usuarios (si su licencia está basada en usuarios) o el número de núcleos (si su licencia está basada en núcleos).

Tableau le proporcionará una nueva clave de producto para aumentar las capacidades actuales de su instalación de Tableau Server. Para poder disfrutar de toda la capacidad combinada para la que tiene licencia, deberá activar esta clave y usarla junto con las claves de producto que ya posea. Cada funcionalidad (por ejemplo, Data Management) y tipo de licencia (por ejemplo, "Explorer") requiere una clave. Para obtener más información sobre la relación entre claves y licencias, consulte la [tsm licenses list](https://help.tableau.com/v0.0/server-linux/es-es/cli_licenses_tsm.htm#TSMLicenseList).

Realice los siguientes pasos para añadir una clave de producto a Tableau Server.

Si Tableau Server no está conectado a Internet, debe realizar una activación sin conexión. Consulte [Activar Tableau Server sin conexión](https://help.tableau.com/v0.0/server-linux/es-es/activate_off.htm).

**Nota:** Si ha actualizado a Tableau Server 2021.1 o una versión posterior, ya no es necesario reiniciar Tableau Server cuando agrega capacidad. Para obtener más información, consulte [Cero licencias de tiempo de inactividad](https://help.tableau.com/v0.0/server-linux/es-es/license_zero_downtime.htm).

1. Abra TSM en un navegador:
    
    `https://<tsm-computer-name>:8850`
2. Haga clic en Licencias en la pestaña Configuración y seleccione Activar licencia:
    
    ![Página de configuración de licencias que muestra una lista de licencias de Tableau Server y sus fechas de vencimiento.](/tableau/next/es-es/server-linux/es-es/Img/licensing.png)
3. Escriba o pegue la nueva clave de producto y haga clic en **Activar**:
    
    ![Ventana emergente de activación de licencia con un campo para indicar una clave de producto de Tableau Server de 20 dígitos.](/tableau/next/es-es/server-linux/es-es/Img/license-activate02_tsm.png)
4. Después de activar la licencia, es posible que se le solicite que se registre en Tableau. En la página Registro, escriba su información en los campos y haga clic en Registrar.
    
    ![Paso de registro del asistente de activación de Tableau Server, con campos obligatorios para completar información de contacto, información de la empresa y detalles regionales.](/tableau/next/es-es/server-linux/es-es/Img/install_02_register.png)

1. Copie la clave de producto en el equipo.
2. Ejecute el comando siguiente:
    
    `tsm licenses activate --license-key <license key>`
3. Después de activar la licencia, es posible que deba registrar Tableau Server. Para hacerlo, cree un archivo de registro y páselo como opción con el comando `tsm register`.

1. Genere una plantilla que pueda editar ejecutando el siguiente comando:
    
    `tsm register --template > /path/to/<registration_file>.json`
2. Edite el archivo de plantilla para crear el archivo de registro completado.
    
    A continuación podrá ver un ejemplo de un archivo de registro en el formato necesario:
    
    {
     "zip" : "97403",
     "country" : "USA",
     "city" : "Springfield",
     "last\_name" : "Simpson",
     "industry" : "Energy",
     "eula" : "yes",
     "title" : "Safety Inspection Engineer",
     "phone" : "5558675309",
     "company" : "Example",
     "state" : "OR",
     "department" : "Engineering",
     "first\_name" : "Homer",
     "email" : "homer@example.com"
    }
3. Después de guardar los cambios en el archivo, páselo con la opción `--file` para registrar Tableau Server:
    
    `tsm register --file /path/to/<registration_file>.json`
    
    Por ejemplo:
    
    `tsm register --file /usr/share/tableau-reg-file.json`