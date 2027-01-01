---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 796845d16721fa11e8f45b0410d42f4e07ffe959ac8e34f20a8ff29ab5b038c4
title: Fundamentos de arquitectura
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/fundamentals/guides/architecture-basics.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/architecture-basics.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f85e3f2500769f509cc5d155b9e16a20b819bc6d444881ec44d68486a496c8c3
products:
  - Fundamentos
  - Architect Site Content Repo
updated_at: 2022-08-01T00:00:00Z
---
# Introducción

Salesforce Customer 360 Platform proporciona una potente [arquitectura dirigida por](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/platform-multitenant-architecture) metadatos para cada instancia de arrendatario de Salesforce individual (también conocida como “organización”). Este documento de fundamentos de arquitectura proporciona una descripción general de áreas donde la arquitectura subyacente de Salesforce Platform crea una consideración clave para las arquitecturas de soluciones construidas en la plataforma.

Existen tres áreas esenciales a comprender al diseñar arquitecturas en Salesforce Platform:

- [Transacciones](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/architecture-basics#transacciones)
- [Metadata Versus Data](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/architecture-basics#metadatos-frente-a-datos)
- [API de plataforma](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/architecture-basics#api-de-plataforma)

## Transacciones

En Salesforce Platform, una transacción puede instanciarse mediante la ejecución de código y/o una operación de base de datos. Una competencia fundamental para la arquitectura en Salesforce es comprender cómo la plataforma define y controla transacciones para arrendatarios. Para mantener los recursos para todos los arrendatarios, Salesforce impone límites a cada arrendatario, calculados por transacción y por organización.

A nivel de transacciones, Salesforce establece [límites reguladores y](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) de ejecución para garantizar que las instancias individuales de ejecución de código y transacciones de base de datos no monopolicen recursos de computación compartidos. A nivel de toda la organización, Salesforce establece límites basados en [edición y tipo](https://help.salesforce.com/s/articleView?id=sf.overview_limits_general.htm&type=5) de función. Los límites de toda la organización también incluyen un cálculo continuo del uso de API entre todas las transacciones en la organización, que están sujetas a [límites de API](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm).

Echemos un vistazo con más detalle a dos partes clave de las transacciones en Salesforce Platform: contexto de ejecución y manipulación de la base de datos.

### Contexto de ejecución

Salesforce calcula los límites de transacciones basándose en un concepto de [contexto de ejecución](https://trailhead.salesforce.com/content/learn/modules/apex_basics_dotnet/execution_context). Es importante comprender que para aplicaciones de Salesforce, esto no es exclusivo de ejecuciones de código personalizado en una única organización de Salesforce. El contexto de ejecución se basa en el motor de tiempo de ejecución de plataforma y todo el código disponible para el motor de tiempo de ejecución para un arrendatario concreto. Esto significa que el código personalizado definido en la organización de un arrendatario, el código de paquetes instalados con esa organización, así como el código contenido en los servicios de la plataforma Salesforce pueden crear instancias de una transacción. La plataforma distingue entre diferentes tipos de código Apex y calcula límites reguladores basándose en esas distinciones.

Consulte la guía del desarrollador de Apex para obtener más información sobre los [límites de transacciones Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

### Manipulación de base de datos

Cuando una transacción implica manipulación de la base de datos, un [orden de ejecución](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm) integrado prescribe cómo se comportarán las diferentes partes de la configuración y el código de su organización. Una clave para comprender cómo utilizar correctamente el orden de ejecución en sus aplicaciones de Salesforce es comprender la integridad de datos sólida que proporciona este comportamiento para sus aplicaciones de Salesforce.

<a href="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" target="_blank">
    <image style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" src="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" alt="Salesforce Order of Execution Diagram">
</a>

La plataforma expone variables de contexto para el estado de operaciones de base de datos en forma de [variables de contexto](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_context_variables.htm) desencadenantes. Es importante comprender que estas variables de contexto de desencadenador describen estados de tiempo de ejecución para todas las transacciones de base de datos en la organización de Salesforce, independientemente de que se hayan definido o no desencadenadores Apex personalizados en esa organización. Están disponibles para herramientas declarativas como Salesforce Flow.

En Salesforce, los datos no se confirman (ni se finalizan las transacciones de datos) hasta la final _después_ de que los comportamientos de desencadenador descritos en el orden de ejecución se hayan completado correctamente. Esto significa que cualquier error fatal o comportamiento de descalificación durante una transacción de datos que se produzca _antes_ de contextos o _después_ de contextos hará que la plataforma revierta todas las operaciones de datos en la transacción. Los cambios solicitados en datos de registro no se confirman en la base de datos y no se ejecuta ninguna lógica posterior a la confirmación. (Apex expone [métodos de base](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm) de datos para permitir un control más granular de los puntos de guardado y el comportamiento de reversión.)

Un antipatrón clave a evitar en su arquitectura de Salesforce es intentar un acceso directo o sustituir el orden de ejecución integrado de la plataforma.

Para obtener una visión más detallada de la lógica detrás de estos comportamientos de integridad de datos integrados, consulte [Por dentro y Por fuera: Transacciones](https://engineering.salesforce.com/inside-and-out-transactions-b9535faa5924) en el blog de Ingeniería de Salesforce.

## Metadatos frente a datos

Al elegir cómo personalizar y ampliar en una organización de Salesforce, es importante comprender qué se considerarán datos y qué se considerarán metadatos desde el punto de vista de Salesforce Platform. Para profundizar en la arquitectura subyacente detrás de esta distinción de datos/metadatos, en el documento Fundamentos de [Arquitectura de múltiples arrendatarios](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/platform-multitenant-architecture#la-capa-de-datos-de-plataforma) de plataforma.

Esta distinción afectará a muchos aspectos del ciclo de vida de desarrollo para su aplicación, como: si un artefacto se copiará o no en [entornos de desarrollo](https://help.salesforce.com/s/articleView?id=sf.create_test_instance.htm&type=5) sandbox, cómo se puede migrar a otros entornos, si puede formar parte o no de un [paquete](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/sharing_apps.htm).

La tabla siguiente ofrece una comparación rápida del desempeño de datos frente a metadatos en lo que se refiere a partes clave del ciclo de vida de la aplicación:

<table>
    <tbody>
        <tr>
            <th scope="colgroup" colspan="1">Comportamiento</th>
            <th scope="colgroup" colspan="1">Data</th>
            <th scope="colgroup" colspan="1">Metadata</th>
        </tr>
        <tr>
            <td>Copiado desde producción en entornos sandbox</td>
            <td>No*</td>
            <td>Sí</td>
        </tr>
        <tr>
            <td>API de migración por metadatos</td>
            <td>No</td>
            <td>Sí**</td>
        </tr>
        <tr>
            <td>Migrar por carga de datos</td>
            <td>Sí</td>
            <td>No</td>
        </tr>
        <tr>
            <td>Se puede incluir en paquetes</td>
            <td>No</td>
            <td>Sí**</td>
        </tr>
        <tr>
            <td>Cuenta en límites de almacenamiento de datos</td>
            <td>Sí</td>
            <td>No</td>
        </tr>
        <tr>
         <td colspan="3">*Los entornos sandbox de copia completa y copia parcial permiten la replicación de datos desde producción.<br/>**Algunos tipos de metadatos no están disponibles para su uso con la API de metadatos y/o paquetes. Puede encontrar excepciones en el <a href=https://developer.salesforce.com/docs/metadata-coverage>Reporte de cobertura</a> de metadatos.</td>
        </tr>
    </tbody>
</table>

A veces esta distinción es bastante obvia. Por ejemplo, los registros individuales en una organización de Salesforce son datos. Los diversos [sObjects](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SObjects.htm) de una organización son metadatos.

Las distinciones pueden ser más complejas cuando se trata de funciones de configuración de organización. Un ejemplo clave es [Configuración personalizada](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_customsettings.htm) frente a [Tipos de metadatos](https://help.salesforce.com/s/articleView?id=sf.custommetadatatypes_about.htm&type=5) personalizados. Ambas funciones le permiten configurar información en una organización de modo que esté disponible fácilmente en tiempo de ejecución y se pueda manipular y gestionar de formas similares a registros de base de datos. Ambas funciones están pensadas para permitir patrones de diseño altamente flexibles y acoplados de forma flexible en código y automatización. Sin embargo, Configuración personalizada se almacena en una organización como datos y Tipos de metadatos personalizados se almacenan como metadatos.

Puede determinar si algo son metadatos viendo si aparecen en el [Reporte de cobertura](https://developer.salesforce.com/docs/metadata-coverage) de metadatos. Este reporte también le informará acerca de comportamientos clave de desarrollo e implementación para un tipo concreto de metadatos.

## API de plataforma

Existen muchas [API de Salesforce Platform](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5). Las API de Salesforce Platform admiten diferentes formatos y protocolos de datos, varios tipos de operaciones y tiempos. Algunas API le permiten interactuar con los datos en una organización de Salesforce, mientras que otras admiten interacciones con los metadatos en una organización concreta. Algunas API están construidas específicamente para gestionar [grandes volúmenes de](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm) transacciones, mientras que otras no. Salesforce actualiza el número de versión para _todas las_ API de Salesforce Platform con cada versión.

Una parte clave de la arquitectura de aplicaciones sólida es asegurarse de que los desarrolladores de aplicaciones [utilicen la API](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5) (y la versión de API) correctas para un caso de uso concreto. Tendrá que considerar los [límites de API](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) integrados para sus organizaciones de Salesforce, muchos de los cuales están determinados por la edición y la activación de funciones. Las API de Salesforce Platform admiten el uso [retrocompatible](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_support_policy.htm), lo que significa que las implementaciones con una versión concreta deben tener un desempeño estable y coherente, incluso cuando se publiquen nuevas versiones de API. Si desea incorporar funciones nuevas o modificadas desde una nueva versión de API, es posible que tenga que refactorizar su aplicación antes de actualizar referencias a la nueva versión de API.

Las muchas API de Salesforce Platform diferentes, junto con la velocidad de las versiones de API de Salesforce, agrega una complejidad significativa al ciclo de vida de cualquier aplicación que utilice las API de Salesforce. Tendrá que planificar evaluaciones regulares de las referencias de API de Salesforce Platform en sus aplicaciones y priorizar los ciclos de mantenimiento de API planificados para mantener las aplicaciones ejecutándose de forma predecible y apropiada.
