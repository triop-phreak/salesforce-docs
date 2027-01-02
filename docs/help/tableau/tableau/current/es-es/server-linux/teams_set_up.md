---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b5c463b5e82442b3f339120ee14737f76d673fdf7ffe0a82b9bf4c57690c6b6
title: Configurar la aplicación de Tableau para Microsoft 365
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8e5f3e3d5b6673f0dd27d31f40c16feb68c8c1dc2d1fb060f0cf373743c0594
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar la aplicación de Tableau para Microsoft 365

La aplicación de Tableau para Microsoft 365 permite a los usuarios ver y comprender sus datos sin abandonar su flujo de trabajo.Con la aplicación Teams, sus usuarios pueden interactuar con las vistas (visualizaciones) y métricas de Tableau y recibir resúmenes y alertas de Tableau Pulse sobre las métricas que siguen.Con los complementos de Word y PowerPoint, los usuarios pueden agregar instantáneas de imagen de vistas y métricas a sus documentos y diapositivas, y actualizar esas instantáneas para mantenerlas actualizadas.Con el complemento de Excel, puede exportar datos de vistas de Tableau y fuentes de datos publicadas a una hoja de trabajo, actualizarla bajo demanda y volver a publicar datos de Excel en Tableau Cloud.

Como administrador de Tableau, instale y configure la aplicación para conectar su sitio de Tableau existente con su implementación de Microsoft 365.Puede instalar la aplicación para Tableau Cloud directamente desde Microsoft Apps Marketplace.Para instalar la aplicación para Tableau Server, descárguela y cárguela de forma lateral.

Para obtener información sobre cómo usar la aplicación Tableau para Microsoft 365, consulte [Acceso al contenido de Tableau en Microsoft 365](https://help.tableau.com/current/server-linux/es-es/teams_explore.htm).Este artículo trata sobre la configuración de la aplicación.

Nota: Si ha establecido el idioma en Tableau o Microsoft 365 en un idioma admitido por Tableau distinto del inglés (EE. UU.), es posible que vea texto en inglés que no está traducido.

## Consulte también

- [Preguntas frecuentes sobre la aplicación de Tableau en GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [Notas de la versión en GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Tutorial de introducción en Youtube](https://www.youtube.com/watch?v=nsa123RgCO0)

## Requisitos previos

Para configurar la aplicación de Tableau para Microsoft 365, necesita estas aplicaciones, cuentas y configuraciones.

- Tableau Cloud o Tableau Server versiones 2023.1 o posteriores
- Una cuenta de administrador de sitio para Tableau Cloud o una cuenta de administrador de servidor para Tableau Server
- Una suscripción a Microsoft 365 para Enterprise
- Microsoft Teams, Word y PowerPoint
- Una cuenta de administrador de Microsoft 365
- Las licencias de usuario de Tableau y Microsoft 365 que se asignan entre sí en función de uno de los atributos de asignación de usuarios
- Rangos de direcciones IP `20.2.0.0/16` y `4.152.0.0/15` agregados a su lista de admisión (solo si el filtrado de IP está habilitado en su sitio de Tableau Cloud)

### Atributos de mapeo de usuarios

Para permitir el inicio de sesión único con Tableau, asigne las cuentas de usuario de Microsoft 365 a las cuentas de usuario de Tableau.Puede configurar esta asignación usando atributos del SDK de Microsoft Teams o del perfil de Microsoft Entra de un usuario.

#### Atributos del SDK de Microsoft Teams

| Atributo | Descripción |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/en-us/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | La dirección de correo electrónico del usuario de Microsoft Teams.En algunos casos, este valor difiere del correo electrónico definido en Microsoft Entra. |
| [User Principal Name](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | La principal forma en que los usuarios inician sesión en Microsoft Entra. |

#### Atributos de perfil de Microsoft Entra

| Atributo | Descripción |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | Corresponde al `user.mail` atributo y representa la dirección de correo electrónico del usuario. |
| [Mail Nickname](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | Corresponde al atributo `user.mailNickname` y representa un alias para el usuario. |
| [Employee ID](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | Corresponde al atributo `user.employeeId` y representa un identificador de empleado asignado por la organización. |
| [On-Premise Distinguished Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | Corresponde al atributo `user.onPremiseDistinguishedName` y representa el nombre distintivo (DN) sincronizado desde un Active Directory local. |
| [On-Premise User Principal Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | Corresponde al atributi `user.onPremiseUserPrincipalName` y representa el userPrincipalName sincronizado desde un Active Directory local. |
| [On-premise SAM Account Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | Corresponde al atributo `user.onPremiseSamAccountName` y representa el samAccountName sincronizado desde un Active Directory local. |
| [Extension Attribute X](https://learn.microsoft.com/en-us/graph/extensibility-overview?tabs=http) | Microsoft Entra le permite agregar hasta 15 atributos adicionales al perfil de Entra de un usuario.Si el nombre de usuario de Tableau no existe en Microsoft Entra, utilice un atributo de extensión para almacenar el nombre de usuario de Tableau de cada usuario de Entra. |

### Requisitos previos adicionales para Tableau Server

La aplicación Tableau usa llamadas API para comunicarse con Tableau Server e insertar contenido interactivo.Estas llamadas deben poder llegar a Tableau Server.

- Si Tableau Server está detrás de un firewall, permite solicitudes HTTP entrantes de los rangos de IP 4.152.0.0/15 y 20.2.0.0/16.
- Asegúrese de que los usuarios puedan acceder a Tableau Server de la misma manera que acceden a Microsoft 365.
    - Si los usuarios deben estar en una VPN para acceder a Microsoft 365, entonces Tableau Server debe ser accesible desde la misma VPN.
    - Si los usuarios pueden acceder a Microsoft 365 desde una red de Internet pública, entonces Tableau Server debe ser accesible desde una red de Internet pública.
    - Si los usuarios pueden acceder a Microsoft 365 a través de aplicaciones móviles, entonces Tableau Server debe ser accesible desde dispositivos móviles.

## Instalar la aplicación para Tableau Server

Para instalar la aplicación para Tableau Server, primero debe editar el manifiesto de la aplicación para personalizar el nombre de host.A continuación, puede elegir instalar la aplicación de Microsoft Teams, los complementos de Word y PowerPoint, o ambos.Para instalar la aplicación para Tableau Cloud, consulte la [Guía de configuración de Tableau Cloud](https://help.tableau.com/current/online/es-es/teams_set_up.htm).

### Descargar y editar el manifiesto de la aplicación

1. En GitHub, [descargue el manifiesto de la aplicación](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip).
2. Extraiga los archivos del archivo de manifiesto de extensión `tableau-server-app-for-teams.zip`.
3. Abra el archivo `manifest.json` en un editor de texto.
4. Busque `manifest.json` para `*.online.tableau.com` y reemplace ese dominio por el nombre de host de su entorno de Tableau Server.Si su URL de Tableau Server es `https://analytics.company.com`, entonces el nombre de host sería `analytics.company.com`.
5. Guarde los cambios de `manifest.json`.
6. Comprima los archivos de la carpeta `tableau-app-for-teams-server` para crear un archivo zip que incluya los cambios.

### Implementar la aplicación Teams

#### Cargar el manifiesto de la aplicación en Microsoft Teams

Las directivas de aplicaciones de su organización determinan si puede instalar aplicaciones de Microsoft Teams.Es posible que se requiera una cuenta de administrador de Microsoft 365 para instalar aplicaciones.

1. Abra el [Centro de administración de Microsoft Teams](https://admin.teams.microsoft.com).
2. En el panel de navegación, seleccione Aplicaciones de Teams > Administrar aplicaciones.
3. Seleccione Acciones > Cargar nueva aplicación.
4. Cargue el archivo `tableau-server-app-for-teams.zip` que ha editado.Recibirá un mensaje de confirmación con un enlace para administrar la aplicación.

#### Instalar y anclar la aplicación para los usuarios

Puede instalar la aplicación para que esté disponible para todos los usuarios o para un subconjunto de ellos.También puede anclar la aplicación para que aparezca en la barra de aplicaciones para sus usuarios.

1. Abra el [Centro de administración de Microsoft Teams](https://admin.teams.microsoft.com).
2. En el panel de navegación, seleccione Aplicaciones de Teams > Directivas de configuración.
3. En Aplicaciones instaladas, seleccione Agregar aplicaciones y luego agregue la aplicación de Tableau.
4. Opcionalmente, en Aplicaciones ancladas, seleccione Agregar aplicaciones y luego agregue la aplicación de Tableau.
5. Guarde los cambios.

Después de añadir la aplicación de Tableau, pueden pasar hasta 24 horas para que la aplicación esté disponible para los usuarios.

### Instalar los complementos de Word, Excel y PowerPoint

Al instalar la aplicación para Microsoft Teams, no se instalan los complementos de Word, Excel y PowerPoint.Los complementos se instalan por separado en el Centro de administración de Microsoft 365.

1. Abra el [Centro de administración de Microsoft 365](https://admin.cloud.microsoft.com).
2. En el panel de navegación, seleccione Agentes > Todos los agentes.
3. Seleccione Cargar agente personalizado.
4. Cargue el archivo `tableau-server-app-for-teams.zip` que ha editado.
5. Elija si desea publicar la aplicación para todos los usuarios o para usuarios específicos y si desea preinstalar la aplicación.
6. Acepte los permisos.
7. Revise y finalice la implementación.

Después de finalizar la implementación, pueden pasar hasta 72 horas para que los complementos estén disponibles para los usuarios.

## Configurar la aplicación de Tableau

Después de instalar la aplicación de Tableau, Microsoft Teams le solicitará que configure la aplicación.Configure la información de su sitio para conectar la aplicación a su sitio de Tableau.

### 1.Crear una aplicación conectada

La aplicación de Tableau para Microsoft 365 usa una aplicación conectada para autenticar a los usuarios con el inicio de sesión único.Crea esta aplicación conectada en Tableau Cloud o Tableau Server.

1. En Tableau Cloud o Tableau Server, cree una aplicación conectada de confianza directa.Para obtener más información, consulte [Configurar aplicaciones conectadas con confianza directa para Tableau Cloud](https://help.tableau.com/current/online/es-es/connected_apps_direct.htm) o [Configurar aplicaciones conectadas con confianza directa para Tableau Server](https://help.tableau.com/current/server/es-es/connected_apps_direct.htm#create-a-connected-app).
    
    - Si limita la lista de dominios permitidos de la aplicación conectada solo a los dominios especificados, agregue los siguientes dominios a la lista de permitidos.
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - Si los usuarios van a acceder a la aplicación desde otras plataformas de Microsoft, agregue dominios adicionales de la lista de [direcciones URL de Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide).
2. Habilite la aplicación conectada.
3. Genere un secreto de aplicación conectada.
4. Copie el ID del cliente de la aplicación conectada, el ID secreto y el valor secreto.Guarde estos valores.Los necesitará cuando configure su sitio de Tableau en Microsoft 365.

### 2.Añadir la configuración de su sitio a la aplicación de Tableau

Al abrir la aplicación de Tableau en Microsoft Teams, si aún no la ha configurado, verá una pantalla de configuración.Para obtener acceso a las opciones de configuración de sitios en Word y PowerPoint, seleccione el botón Configuración de la parte inferior del panel del complemento.

1. Para Etiqueta, asigne un nombre al sitio.Este nombre aparece para los usuarios de la aplicación Microsoft 365.Si no especifica una etiqueta, la aplicación muestra el nombre del sitio.Este campo es opcional.
2. En el campo Nombre del sitio de Tableau, indique el nombre del sitio tal como aparece en su URL.Por ejemplo, para la URL `https://us-west-2b.online.tableau.com/#/site/mysitename/home`, debe escribir `mysitename`.Si va a conectar la aplicación a Tableau Server y quiere usar el sitio predeterminado, deje este campo en blanco.
3. Para URL base, escriba la parte de la URL del sitio que termina en `tableau.com`, por ejemplo, `https://us-west-2b.online.tableau.com`.
4. Para Atributo de mapeo de usuarios, seleccione el atributo de Microsoft Entra que se utiliza para autenticar al usuario con el inicio de sesión único.
5. Para ID de aplicación conectada, ID secreto de aplicación conectada y Valor secreto de aplicación conectada, pegue los valores que copió cuando creó la aplicación conectada.
6. Seleccione Añadir configuración de sitio.

La aplicación de Tableau prueba la conexión antes de guardar los detalles de configuración.La configuración del sitio no se agregará si la aplicación no se puede conectar a Tableau.Este error puede deberse a que la aplicación conectada no puede autenticarse, la aplicación conectada no está habilitada, la información del sitio es incorrecta o porque la cuenta que está usando no es una cuenta de administrador de Tableau.También podría significar que la aplicación no puede acceder a Tableau Server porque está detrás de un firewall.

## Añadir o eliminar configuraciones de sitios

Después de agregar una configuración de sitio, puede agregar sitios adicionales o eliminar una configuración de sitio existente.

1. En la aplicación de Tableau para Microsoft Teams, seleccione la pestaña Configuración.O bien, en el panel del complemento de Word o PowerPoint, seleccione el botón **Configuración**.
2. En Configuración, seleccione la pestaña Configuración del sitio de Tableau.
3. Para agregar un sitio, seleccione Agregar detalles del sitio.Para eliminar un sitio, también puede seleccionar el icono Eliminar de ese sitio.Para que aparezcan estas opciones, debe ser administrador de sitio en el sitio de Tableau al que está conectado actualmente.