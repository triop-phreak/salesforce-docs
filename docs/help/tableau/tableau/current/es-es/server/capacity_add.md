---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71257ac3daa546c77565d18d8663f8b1f963792b37c9a657842f0d163a35f5ac
title: Añadir capacidad a Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/es-es/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f01a30d71b5a836ba09da7393d95a57558b3ff652123cfc921dfc254af77156f
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Saltar al contenido principal](#main-content)

# Añadir capacidad a Tableau Server

Puede que necesite añadir más capacidad a su instalación de Tableau Server para poder aumentar el número de usuarios (si su licencia está basada en usuarios) o el número de núcleos (si su licencia está basada en núcleos).

Tableau le proporcionará una nueva clave de producto para aumentar las capacidades actuales de su instalación de Tableau Server. Para poder disfrutar de toda la capacidad combinada para la que tiene licencia, deberá activar esta clave y usarla junto con las claves de producto que ya posea. Cada funcionalidad (por ejemplo, Data Management) y tipo de licencia (por ejemplo, "Explorer") requiere una clave. Para obtener más información sobre la relación entre claves y licencias, consulte la [tsm licenses list](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm#TSMLicenseList).

Realice los siguientes pasos para añadir una clave de producto a Tableau Server.

Si Tableau Server no está conectado a Internet, debe realizar una activación sin conexión. Consulte [Activar Tableau Server sin conexión](https://help.tableau.com/current/server/es-es/activate_off.htm).

**Nota:** Si ha actualizado a Tableau Server 2021.1 o una versión posterior, ya no es necesario reiniciar Tableau Server cuando agrega capacidad. Para obtener más información, consulte [Cero licencias de tiempo de inactividad](https://help.tableau.com/current/server/es-es/license_zero_downtime.htm).

1. Si el equipo en el que está ejecutando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de continuar.
2. Abra TSM en un navegador:
    
    `https://<tsm-computer-name>:8850`
3. Haga clic en Licencias en la pestaña Configuración y seleccione Activar licencia:
    
    ![Página de configuración de licencias que muestra una lista de licencias de Tableau Server y sus fechas de vencimiento.](/tableau/current/es-es/server/es-es/Img/licensing.png)
4. Escriba o pegue la nueva clave de producto y haga clic en **Activar**:
    
    ![Ventana emergente de activación de licencia con un campo para indicar una clave de producto de Tableau Server de 20 dígitos.](/tableau/current/es-es/server/es-es/Img/license-activate02_tsm.png)
5. Después de activar la licencia, es posible que se le solicite que se registre en Tableau. En la página Registro, escriba su información en los campos y haga clic en Registrar.
    
    ![Paso de registro del asistente de activación de Tableau Server, con campos obligatorios para completar información de contacto, información de la empresa y detalles regionales.](/tableau/current/es-es/server/es-es/Img/install_02_register.png)

1. Si el equipo en el que está ejecutando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de continuar.
2. Copie la clave de producto en el equipo.
3. Ejecute el comando siguiente:
    
    `tsm licenses activate --license-key <license key>`
4. Después de activar la licencia, es posible que deba registrar Tableau Server. Para hacerlo, cree un archivo de registro y páselo como opción con el comando `tsm register`.
    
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
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`