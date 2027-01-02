---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 913485c39e1f0ef18cc07d41e8f052fc754b04aa40d21a35bc8591234d579ede
title: Aprovechar las funciones de atributos de usuario (UAF) con los componentes web Lightning de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/lwc_uaf.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/lwc_uaf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbd54c25504432d13456fc491e5c82a4b717fa4a5573e6858e0b534740ef3d95
description: Use User Attribute Functions (UAF) with Tableau Lightning web components for row-level security.
---
[Saltar al contenido principal](#main-content)

# Aprovechar las funciones de atributos de usuario (UAF) con los componentes web Lightning de Tableau

Puede aprovechar las funciones de atributos de usuario (UAF) con sus componentes web Lightning (LWC), vistas de Tableau y Pulse para mostrar datos específicos en función de los atributos del usuario que mira una visualización. Las [funciones de atributos de usuario](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm) proporcionan seguridad a nivel de fila para que las personas que vean tu visualización solo vean datos que sean relevantes para ellos. Para obtener más información sobre las UAF, consulte [Descubrir el poder de los análisis personalizados con funciones de atributos de usuario](https://www.tableau.com/es-es/blog/unlock-power-personalized-analytics-user-attribute-functions).

Requisitos previos

- El inicio de sesión único (SSO) con autenticación de token está configurado para los componentes web de Lightning de Tableau. Consulte [Configurar los componentes web Lightning de Tableau y el inicio de sesión único (SSO) con autenticación de token](https://help.tableau.com/current/server/es-es/lwc_seamless_auth.htm).
- Tableau está configurado para capturar atributos de usuario en flujos de trabajo de autenticación. Consulte [Permitir la captura de atributos de usuario](https://help.tableau.com/current/server/es-es/lwc_seamless_auth.htm#allow-capture-of-user-attributes).
- El contenido de Tableau que se va a insertar incluye [funciones de atributos de usuario](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm). Para ver un ejemplo de cómo utilizar funciones de atributos de usuario en un libro de trabajo de Tableau, consulte [Comprobar que el autor del contenido incluye funciones de atributos de usuario](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html#4-ensure-the-content-author-includes-user-attribute-functions).

## Definiciones de reclamaciones de UAF de Tableau en Salesforce

Las definiciones de reclamaciones UAF de Tableau le permiten incluir reclamaciones de atributos de usuario en el JWT. Los valores de estos atributos se pueden extraer de los objetos Cuenta, Usuario, Oportunidad u Objetos de caso en Salesforce. Cuando se utiliza junto con funciones de atributos de usuario en el contenido de Tableau, solo se muestran los datos que coinciden con los atributos especificados.

Por ejemplo, un tablero de Tableau se puede configurar para mostrar solo datos de ventas donde el valor en su columna de datos \[Estado/Provincia\] coincida con uno de los valores en el reclamo JWT para el atributo 'estado'.

**Sintaxis**: USERATTRIBUTEINCLUDES('nombre\_atributo', valor esperado)

**Ejemplo**: USERATTRIBUTEINCLUDES('estado', \[Estado/Provincia\])

La creación de una definición de reclamación en Salesforce puede incluir la información específica del usuario adecuada en el JWT. En este ejemplo, el atributo 'estado' se puede completar con valores de cuentas donde el usuario actual es el propietario de la cuenta, extrayendo valores del campo Estado/Provincia de facturación.

**Ejemplo de definición de reclamación**

- Nombre de la definición: state\_Account\_BillingState
- Nombre del atributo: estado
- Objeto de destino: Cuenta
- Campo de objeto de destino: estado/provincia de facturación
- Relación del objeto de destino del Viewer: el Viewer actual es el propietario de la cuenta

En el caso de un representante de ventas que posee cuentas en Washington, Oregón y California, el JWT incluirá una reclamación para "estado" con los valores \[WA, OR, CA\]. El dashboard de Tableau entonces solo mostraría datos con valores de \[Estado/Provincia\] que coincidan con WA, OR o CA.

## Compatibilidad con usuarios externos en Experience Cloud

Las funciones de atributos de usuario (UAF) y el mapeo de host son compatibles con **usuarios externos** acceder a Tableau a través de sitios de Experience Cloud. Esto permite que los atributos de Salesforce asociados con el usuario externo que ha iniciado sesión se incluyan en el JWT, lo que permite vistas personalizadas de Tableau basadas en los datos de ese usuario.

Los usuarios externos incluyen usuarios autenticados de Experience Cloud, como socios y usuarios de la comunidad de clientes. **No se admiten usuarios invitados.**

Para garantizar un correcto funcionamiento:

- Los usuarios externos deben tener acceso a los registros relevantes utilizados por UAF y Mapeo de host.
- Los siguientes objetos deben configurarse para permitir el acceso externo (por ejemplo, Público de solo lectura):
    - Token de función de atributo de usuario de Analytics
    - Asignación de host
- Las reclamaciones de UAF deben ser creadas y configuradas por un usuario interno de Salesforce con acceso de configuración.

Con la configuración de uso compartido adecuada, UAF y la asignación de host funcionarán de la misma manera para los usuarios externos que para los usuarios internos.

## Crear una definición

Para crear una definición de atributo de usuario, siga estos pasos:

1. En su aplicación de Salesforce, seleccione el icono en forma de engranaje que aparece en la esquina superior derecha y luego seleccione Setup (Configuración).
2. En el panel de navegación izquierdo, escriba “Tableau” en la barra Quick Find (Búsqueda rápida).
3. Seleccione la página de configuración Definición de reclamaciones UAF de Tableau.
4. Seleccione Crear nueva .
5. Complete los valores de definición:
    
    1. Nombre de definición: escriba un nombre único. (Ejemplo: estado\_Cuenta\_EstadoDeFacturación)
    2. Nombre del atributo: escriba el nombre del atributo especificado por la función de atributo de usuario en Tableau. (Ejemplo: estado)
    3. Objeto de destino: seleccione el objeto de destino del cual desea extraer los valores. Actualmente, los LWC de Tableau admiten los objetos Usuario y Cuenta.
    4. Campo de objeto de destino: seleccione el campo en el objeto de destino del cual desea extraer los valores. (Ejemplo: Estado/provincia de facturación)
    5. Relación entre el viewer y el objeto de destino: seleccione la relación entre el viewer actual y el objeto de destino. (Ejemplo: El viewer actual es el propietario de la cuenta).
6. Seleccione Guardar. O, si desea volver a la página de configuración de Definición de reclamaciones UAF de Tableau sin guardar, seleccione Cancelar.

## Agregar una definición a una página de componente web de Lightning de Tableau

### Páginas Inicio, Aplicación y Registro de Lightning

Para agregar una definición:

1. Haga clic en Seleccionar…
2. Utilice las flechas para mover las definiciones disponibles al campo Seleccionado.
3. Seleccione Aceptar.
4. Repita el procedimiento para todos los componentes web Lightning de Tableau en la misma página. Para obtener más información, consulte [Consideraciones para varios componentes en la misma página](#Consider).

### Páginas de Experience Cloud y la barra de utilidades

Introduzca una lista separada por comas de nombres de definiciones de reclamaciones de UAF. Para copiar nombres de definiciones, desde la aplicación Salesforce, vaya hasta la página de configuración de Definición de reclamaciones de UAF de Tableau y seleccione Copiar.

### Consideraciones para varios componentes en la misma página

Si se agregan varios componentes web de Tableau View o Tableau Pulse Lightning a la misma página, cada componente debe tener el mismo conjunto de nombres de definición de UAF. Solo uno de los componentes se autentica en Tableau y esa sesión se utilizará para cargar ambos componentes. Esto significa que la información de atributos de usuario relevante para ambos componentes debe estar presente en esa sesión, sin importar qué componente realice la autenticación.

Por ejemplo:

- Si tiene dos componentes de Tableau View y uno necesita información de atributos de usuario de la definición A y el otro necesita información de atributos de usuario de la definición B, ambos componentes deben incluir las definiciones A y B.
- Si un componente de Tableau View necesita la definición A, pero el componente de Tableau Pulse en la misma página no necesita ninguna información de atributos de usuario, ambos componentes deben incluir la definición A.

## Eliminar una definición

Para eliminar una definición de atributo de usuario, siga estos pasos:

1. En su aplicación de Salesforce, seleccione el icono en forma de engranaje que aparece en la esquina superior derecha y luego seleccione Setup (Configuración).
2. En el panel de navegación izquierdo, escriba “Tableau” en la barra Quick Find (Búsqueda rápida).
3. Seleccione la página de configuración Definición de reclamaciones UAF de Tableau.
4. Seleccione Eliminar para la definición que desea eliminar.

### Páginas Inicio, Aplicación y Registro de Lightning

Si elimina una definición que ya está agregada a un LWC de Tableau, actualice la página en Lightning App Builder para actualizar las definiciones disponibles. Las definiciones eliminadas se eliminan automáticamente.

### Páginas de Experience Cloud y la barra de utilidades

Las definiciones eliminadas no se eliminan automáticamente del campo del componente LWC de Tableau. Las definiciones eliminadas en el campo de componente Nombres de definición de UAF no causarán problemas, pero crearán un desorden innecesario y confuso. Para eliminar definiciones del campo de componente LWC de Tableau, seleccione el campo Nombres de definición de UAF y elimine manualmente cualquier nombre que ya no esté en uso.