---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26836f2847a93f49202c749d1c0fe5cab9978caadebd544b9e15126e88876292
title: Activar y registrar Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/activate.md
canonical_url: https://help.tableau.com/current/server/es-es/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8df9c7a2de84dc85214712b4c5846d3182c99ba42d82b1d94cd1452d342745a
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[Saltar al contenido principal](#main-content)

# Activar y registrar Tableau Server

Antes de que pueda usar Tableau Server, debe activarlo y registrarlo.

Tableau Server requiere al menos una clave de producto que active el servidor y especifique la cantidad de niveles de licencia que puede asignar a los usuarios. Puede obtener a las claves de producto desde el [portal de clientes](https://customer.tableau.com/).

Si tiene que activar Tableau Server en un equipo sin conexión, consulte [Activar Tableau Server sin conexión](https://help.tableau.com/current/server/es-es/activate_off.htm). Si necesita activar más claves de producto para añadir capacidad a una instalación de Tableau Server existente, consulte [Añadir capacidad a Tableau Server](https://help.tableau.com/current/server/es-es/capacity_add.htm).

## Requisito previo

Antes de continuar con los procedimientos de este tema, cumpla los siguientes requisitos previos como se describe en [Instalar y configurar Tableau Server](https://help.tableau.com/current/server/es-es/install_config_top.htm):

- [Instalar TSM](https://help.tableau.com/current/server/es-es/setup.htm)
- TSM utiliza el puerto 8850. Si está ejecutando un cortafuegos local, abra el puerto 8850.
- [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm)

1. Si el equipo en el que está instalando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de continuar.
2. [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
    
    La cuenta que utilice debe tener privilegios administrativos en el equipo en el que está instalado TSM.
3. En la página **Activar**, escriba o pegue la clave de producto y haga clic en **Activar clave de producto**.
    
    **Nota:** En versiones anteriores a 2023.3.0 aparece una opción para activar una licencia de prueba. Esta opción se eliminó a partir de la versión 2023.3.0. Para conocer las opciones para probar Tableau Server, póngase en contacto con su representante de cuentas.
    
    Después de activar la clave de producto, aparece en **Claves de producto activadas**.
    
    ![Una pantalla de activación de Tableau Server, que incluye un campo para escribir la clave de licencia del producto de 20 caracteres.](/tableau/current/es-es/server/es-es/Img/install_01_activate.png)
4. Para activar otra clave de producto, escriba sobre la clave que acaba de introducir para añadir la nueva clave de producto y, a continuación, haga clic en Activar clave de producto. Después de activar la clave de producto, aparece en Claves de producto activadas. Siga añadiendo claves de producto de esta manera hasta que haya terminado.
5. Cuando haya terminado de activar las claves de producto, haga clic en Siguiente.
    
    **Nota:** Si las claves de producto que ha activado no tienen la capacidad necesaria, como no tener suficientes núcleos o solo una clave de producto de rol Viewer, Tableau Services Manager muestra el cuadro de diálogo Licencias insuficientes aplicadas. Haga clic en Activar otra clave de producto para agregar otra clave de producto y aumentar la capacidad en la instalación de Tableau Server.
    
    ![Una notificación de que la activación de claves de producto para la implementación de Tableau Server es insuficiente.](/tableau/current/es-es/server/es-es/Img/install_01_insufficient_product_keys.png)
6. En la página Registro, escriba la información en los campos y haga clic en Registrarse.
    
    ![Paso de registro del asistente de activación de Tableau Server, con campos obligatorios para completar información de contacto, información de la empresa y detalles regionales.](/tableau/current/es-es/server/es-es/Img/install_02_register.png)

### Configurar para proxy de reenvío

Si el equipo en el que está instalando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de continuar.

### Activar Tableau Server

Para activar Tableau Server para el uso en producción, debe tener una clave de producto.

Para activar una clave de producto, ejecute el comando siguiente:

```
tsm licenses activate -k <product key>
```

Para activar una prueba de dos semanas, ejecute el siguiente comando:

```
tsm licenses activate -t
```

Si no es capaz de activar Tableau, por ejemplo, si recibe un error como este:

License Server not available

consulte [Activar Tableau Server sin conexión](https://help.tableau.com/current/server/es-es/activate_off.htm).

**¿Qué ocurre si se produce un error de acceso denegado al intentar ejecutar comandos de TSM?**

Compruebe que la cuenta que utilice sea miembro del grupo de administradores locales en el equipo Windows en el que haya instalado Tableau Server.

### Registrar Tableau Server

Después de la activación deberá registrar Tableau Server. Para hacerlo, cree un archivo de registro y páselo como opción con el comando `tsm register`.

1. Genere una plantilla que pueda editar ejecutando el siguiente comando:
    
    `tsm register --template > /path/to/<registration_file>.json`
2. Edite el archivo de plantilla para crear el archivo de registro completado.
    
    A continuación podrá ver un ejemplo de un archivo de registro en el formato necesario:
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **Notas:**
    
    - El campo `opt_in` indica su preferencia por recibir comunicaciones de marketing de Tableau. El valor predeterminado es `false` para muchos países. Las leyes específicas de cada país pueden afectar al valor predeterminado de este campo. Para obtener más información, consulte [Información de privacidad](https://www.salesforce.com/ap/company/privacy/) en el sitio web de Salesforce.
    - El campo `eula` confirma que acepta el Acuerdo de licencia de usuario final (EULA). El valor predeterminado es `accept`. Debe aceptar el EULA para usar Tableau Server. Si no lo acepta, no podrá ejecutar Tableau Server.
3. Después de guardar los cambios en el archivo, páselo con la opción `--file` para registrar Tableau Server:
    
    `tsm register --file /path/to/<registration_file>.json`
    
    Por ejemplo:
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

Si tiene una clave de producto para Data Management o Advanced Management, debe activar esa clave para usar la funcionalidad adicional. Las claves de producto para licencias de complementos solo deben activarse después de que se haya activado, al menos, una clave de producto de capacidad en el servidor.

- Para obtener información sobre la licencia en Tableau Data Management, consulte [Licencia de Data Management](https://help.tableau.com/current/server/es-es/dm_license.htm).
- Para obtener información sobre la licencia en Tableau Advanced Management, consulte [Acerca de Tableau Advanced Management en Tableau Server](https://help.tableau.com/current/server/es-es/itm_intro.htm).

## Siguiente paso

- [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server/es-es/config_general.htm)

## Otros artículos de esta sección