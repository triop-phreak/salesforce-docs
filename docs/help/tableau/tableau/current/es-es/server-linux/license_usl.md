---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f76440660dc6ee53bb9916b17ebe99ef6b99dd3a6c0d2470993e67d9814fdff5
title: Licencias por suscripción actualizable
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c346e499b67ab90ad5288842946308a25f8ed56da53b9b310a0854327314786
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Saltar al contenido principal](#main-content)

# Licencias por suscripción actualizable (USL)

La licencia por suscripción actualizable simplifica los requisitos de administración de licencias de Tableau Server al eliminar la necesidad de administrar múltiples claves de producto independientes en diferentes tipos de productos, funciones o períodos de suscripción.

## Comprender los conceptos básicos de USL

Con la USL, todas las funciones y atributos con licencia de su implementación de Tableau (los “derechos de licencia”) se proporcionan como una única clave de producto unificada.

Además, la USL consolida la entrega de renovaciones de licencia, complementos y cambios de derechos posteriores en actualizaciones que se realizan en esa clave de producto única y actualizable a lo largo del tiempo, de modo que refleje de manera consistente la totalidad de los derechos de licencia de la implementación indicada.

Imagine que cada actualización agrega una capa de atributos nuevos a la clave de producto existente. Cada una de estas actualizaciones con capas dispone del ID de activación único correspondiente. Cuando sincroniza la instalación de Server con el servicio de licencias de Tableau (activando o actualizando su clave de producto), el ID de activación más reciente se despliega en la instalación local de Server para reflejar la actualización de los derechos de licencia de su implementación.

El proceso requerido para desplegar el ID de activación más reciente de su clave de producto dependerá de la conectividad a Internet de su implementación.

## Activación de USL en entornos en línea o conectados

En entornos en línea o conectados, la clave de producto USL utilizada para activar y desbloquear los derechos de licencia de su implementación permanece constante a lo largo del tiempo.

- Gracias a la comunicación en tiempo real con los servicios de licencias alojados de Tableau, basta con activar o actualizar la clave de producto USL original (que se muestra como el “Nombre de clave” en el Portal del cliente de Tableau) para que el entorno conectado despliegue automáticamente el ID de activación más reciente disponible para sus derechos de licencia.
- En el caso de las instalaciones de Server configuradas para utilizar el servicio de licencias de autorización de ejecución (ATR) de Tableau, estas actualizaciones se descargan en segundo plano de forma silenciosa durante las consultas periódicas a Server con el servicio ATR.

## Activación de USL en entornos sin conexión o desconectados

En entornos sin conexión o desconectados, no existe comunicación directa entre el servidor y los servicios de licencia alojados de Tableau, por lo que la clave de producto de USL no se puede utilizar para recuperar automáticamente las nuevas actualizaciones del ID de activación.

- En su lugar, los administradores deben activar directamente el ID de activación más reciente mediante el proceso de activación sin conexión de Tableau para reflejar las actualizaciones de los derechos de licencia de la implementación.
- Una vez que se agrega un nuevo ID de activación a los derechos de licencia, no se puede utilizar ningún ID de activación anterior para la activación; se vuelven obsoletos a nivel funcional.
- Con ese objetivo, el ID de activación más reciente siempre se muestra en el Portal del cliente de Tableau como el “ID de activación sin conexión” que aparece en la página Detalles de licencia de su clave de producto USL.
- Dado que se generan nuevos ID de activación para todas las actualizaciones de los derechos de licencia, el ID de activación sin conexión cambiará continuamente a lo largo del tiempo.

> [!IMPORTANT]
> 
> **Importante:** La activación sin conexión de Tableau requiere que los clientes utilicen el ID de activación sin conexión más reciente para activar cualquier instalación nueva del software.

### Administración de las actualizaciones de los derechos de licencia en entornos sin conexión

Dado que es necesario utilizar el ID de activación sin conexión más reciente al activar su clave de producto de USL en un entorno desconectado, es importante que obtenga el ID de activación sin conexión actual en el Portal del cliente de Tableau antes de intentar activar cualquier instalación nueva o ya existente de Tableau Server. Es posible que este ID no coincida con el que utilizó la última vez.

Los sistemas de aprovisionamiento de Salesforce se sincronizan periódicamente para garantizar un cumplimiento completo y riguroso, lo que puede provocar que se genere un nuevo ID de activación sin conexión para sus derechos de licencia sin relación con ninguna compra o renovación de suscripción específica. No olvide consultar el Portal del cliente _antes_ de realizar cualquier cambio en la licencia activa de su implementación y de implementar una nueva instalación del software de Server para confirmar el ID de activación sin conexión actual y asegurarse de que el proceso de activación se completa correctamente.

A continuación encontrará algunos puntos clave relacionados con el ciclo de vida del ID de activación sin conexión:

- Para completar correctamente la activación _deberá realizar siempre los siguientes pasos_:
    
    1. Desactivar el ID de activación sin conexión anterior, y
    2. Activar el ID de activación sin conexión actual.
    
    En las instalaciones de Server configuradas para usar ATR (sin conexión), el ID de activación sin conexión anterior se desactiva de forma automática.
- La asignación de un nuevo ID de activación sin conexión _impedirá que las nuevas_ activaciones puedan usar los ID de activación sin conexión anteriores.
    
    Por ello, debe asegurarse de consultar el Portal del cliente antes de llevar a cabo cualquier actualización de licencia en su implementación.
- Un nuevo ID de activación sin conexión _no afectará_ a los entornos de Server en los que ya haya activado su clave de producto de USL.
    
    - Estas instalaciones no reflejarán la actualización de los derechos de licencia hasta que se aplique directamente el nuevo ID de activación sin conexión.

### Instrucciones de activación sin conexión para USL

**Nota**: Al usar ATR y activar una licencia USL para Tableau Server, puede usar la opción **Nombre de clave** del producto o el **ID de activación sin conexión**. Recomendamos usar el Nombre de clave porque no necesita determinar el ID de activación sin conexión.

Para activar la licencia USL en un entorno sin conexión o desconectado:

1. Busque la clave de producto o el ID de activación sin conexión actuales de su implementación de Tableau Server.
    
    Para ver el ID de activación sin conexión en el Portal del cliente de Tableau, navegue hasta el panel Licencias y haga clic en su clave de producto de USL para abrir la página Detalles de licencia. La cadena de 20 dígitos tiene la etiqueta "ID de activación sin conexión". Para obtener más información, consulte el artículo de la base de conocimientos [Encontrar la clave correcta para la activación sin conexión en Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=es-es).
2. Active la clave de producto o el ID de activación sin conexión en Tableau Server, según su método de activación.
    
    Siga los pasos para activar Tableau Server sin conexión (aplicable a claves de producto de USL y anteriores a USL) en [Activar Tableau Server sin conexión](https://help.tableau.com/current/server-linux/es-es/activate_off.htm).

### Actualizaciones de derechos de licencia sin conexión para USL

Los pasos necesarios para realizar cambios en los derechos de licencia en un entorno sin conexión dependerán de cuál sea su método de activación (ATR o una licencia FNO heredada) y su versión de Tableau Server.

- ATR _y_ versión 2023.1.0 o superiores:
    
    No se admite la activación sin conexión para cambios de licencia con ATR. Las licencias deben eliminarse localmente de la instalación de Tableau Server y el soporte técnico debe desactivar manualmente la licencia. Para obtener más información, consulte el artículo de Knowledge [Tableau Server 2023.1+: Desactivación de licencias sin conexión con ATR no disponible](https://help.salesforce.com/s/articleView?id=001534333&type=1).
- Activación mediante una licencia FNO heredada _o_ cualquier otra versión anterior a 2023.1.0:
    
    1. Obtenga el ID de activación sin conexión actual desde el Portal del cliente.
    2. Detenga Tableau Server:
        
        tsm stop
    3. Inicie la desactivación sin conexión de la clave activada existente en Server. Este ID de activación sin conexión está ahora obsoleto en su entorno. La desactivación sin conexión genera un archivo de solicitud de devolución. Guarde este archivo. Lo necesitará en un paso futuro.
    4. Inicie una solicitud de activación sin conexión para el nuevo ID de activación sin conexión. Esta acción generará una solicitud de activación. Guarde este archivo para el siguiente paso.
    5. Transfiera tanto el archivo de solicitud de devolución como los archivos de solicitud de activación a un equipo que disponga de acceso a Internet.
    6. Vaya a la [página de activación sin conexión](https://www.tableau.com/es-es/support/activation) e inicie dos solicitudes en este orden:
        
        1. Cargue el archivo de solicitud de devolución y descargue el archivo de respuesta; guárdelo y continúe el proceso.
        2. Cargue el archivo de solicitud de activación y descargue el archivo de respuesta; guárdelo y continúe el proceso.
    7. Transfiera tanto el archivo de respuesta de devolución como el archivo de respuesta de activación al equipo de Tableau Server desconectado.
    8. Aplique el archivo de respuesta de devolución.
    9. Aplique el archivo de respuesta de activación.
    10. Inicie Tableau Server:
        
        tsm start