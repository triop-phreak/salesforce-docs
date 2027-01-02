---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1d6e4f0ceda812b368f08db84aa8376f3d9d8827a3a04b0940772c1ed772d2e
title: Migrar conexiones de Rserve de TCP a HTTP
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/es-es/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d156b9e215b50064e91281013d66cb37f838b5f8686b5e7c33ad6c3321b163e
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Saltar al contenido principal](#main-content)

# Migrar conexiones de Rserve de TCP a HTTP

A partir de octubre de 2026, puede conectarse a Rserve a través de HTTP.Antes de octubre de 2026, Tableau se comunicaba con Rserve solo en la capa de transporte (TCP).Una conexión Rserve-by-HTTP utiliza la [API de extensiones de análisis](https://tableau.github.io/analytics-extensions-api/), por lo que tiene las mismas ventajas que TabPy y otras extensiones de análisis en Tableau:

- Acceso a [cálculos del modelo](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm#directly-query-external-analytics-models) y al [Explorador de funciones](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Las solicitudes simples a su extensión son hasta 10 veces más rápidas.
- El límite de carga útil aumenta de 6 MB a 100 MB.
- El tiempo de espera de la solicitud aumenta de 30 segundos a 60 minutos.

**Nota**: Rserve-by-TCP no tiene una fecha de obsolescencia, pero con el tiempo Rserve solo estará disponible a través de HTTP.Si migra ahora, obtendrá de inmediato las ventajas de Rserve-by-HTTP y no tendrá que tomar medidas más adelante.

La migración es un proceso único:

1. [Paso 1: Configurar un extremo HTTP para Rserve](#step1RserveHTTP)
2. [Paso 2: Reemplazar o actualizar la conexión de Rserve](#step2RserveHTTP) - O bien:
    - **Cree una nueva conexión HTTP de Rserve**.Este enfoque le permite dejar intacta la conexión existente mientras crea y prueba una nueva conexión Rserve.Deberá editar los libros de trabajo uno por uno para completar la migración.
    - **Edite su conexión Rserve existente para que use HTTP**.Este enfoque es más rápido, pero actualiza automáticamente la conexión para todos los libros de trabajo que la usan.
3. (Opcional) [Paso 3: actualizar las conexiones del libro de trabajo](#step3RserveHTTP) - Si decide crear una nueva conexión HTTP de Rserve, tendrá que actualizar los libros de trabajo que utilicen la conexión anterior para que usen la nueva conexión.

Para obtener información general sobre cómo configurar extensiones de análisis, consulte .[Configurar conexiones con extensiones de análisis](https://help.tableau.com/current/online/es-es/config_r_tabpy.htm)..Para obtener información sobre el uso de extensiones de análisis en libros de trabajo, consulte [Pasar expresiones con extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm) en _Ayuda de Tableau Desktop y de la creación web_.

## Impacto en los usuarios

Una vez migradas las conexiones de Rserve a HTTP, el impacto en los autores y usuarios corporativos debería ser mínimo o nulo.La experiencia de análisis no cambia, salvo por un rendimiento potencialmente más rápido y el acceso al Explorador de funciones.El contenido existente seguirá funcionando después de que se actualice su conexión.

## Paso 1: Configurar un extremo HTTP para Rserve

Para migrar Rserve de TCP a HTTP, reemplace su conexión de Rserve existente por una que funcione a través de la API de extensiones de análisis.Puede usar cualquier método, siempre que implemente la API de extensiones de análisis, específicamente los extremos `/info` y `/evaluate`.

Recomendamos [RestRserve](https://restrserve.org/), que es el método descrito en esta sección.Alternativamente, puede usar [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (anteriormente RStudio Connect) como su integración de R, pero ese método requiere cambios en los libros de trabajo existentes.

Para ver un ejemplo con RestRserve, consulte el [Ejemplo: RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "Ejemplo de RestRserve en GitHub") en el sitio de GitHub de la API de extensiones de análisis de Tableau.

## Paso 2: Reemplazar o actualizar la conexión de Rserve

Las nuevas conexiones de Rserve usan HTTP de forma predeterminada.Para cambiar una conexión entre HTTP y TCP, haga clic en Usar TCP o Usar HTTP en la esquina superior derecha del cuadro de diálogo de conexión de Rserve.La opción cambiará según el tipo de conexión configurado.Para las conexiones HTTP predeterminadas, el cuadro de diálogo tiene este aspecto:

![Cuadro de diálogo Nueva conexión HTTP de Rserve con el enlace Usar TCP en la esquina superior derecha y campos para el nombre de la conexión, el nombre de host, el puerto, el nombre de usuario y la contraseña.](/tableau/current/es-es/online/es-es/Img/rserve-http-connection-dialog.png)

Cambie a una conexión HTTP Rserve de una de estas dos maneras:

- **Crear una nueva conexión**: Cree una nueva conexión con Rserve como tipo de conexión (de forma predeterminada será HTTP) mientras mantiene su conexión TCP existente.
    
    Con este enfoque, puede crear y probar la nueva conexión con uno o más libros de trabajo para asegurarse de que funciona como se espera.A continuación, debe cambiar cada libro de trabajo de la conexión antigua a la nueva.Una vez que todos los libros de trabajo se hayan actualizado para usar la nueva conexión, puede eliminar la conexión anterior.
    
    Para obtener información detallada, consulte [Configurar conexiones con extensiones de análisis](https://help.tableau.com/current/online/es-es/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    o
- **Editar la conexión in situ**: Edite la conexión Rserve existente y cámbiela de TCP a HTTP haciendo clic en Usar HTTP.
    
    Con este enfoque, puede actualizar rápidamente todos los libros de trabajo editando la conexión existente de Rserve.Una vez editada, cualquier libro de trabajo que utilice la conexión existente usará automáticamente la conexión actualizada con HTTP.
    
    **Importante**: Al editar la conexión in situ, todos los libros de trabajo que usan la conexión cambian inmediatamente a HTTP.Por este motivo, debe probar su nuevo extremo HTTP con un solo libro de trabajo antes de editar la conexión existente.

## Paso 3: actualizar las conexiones del libro de trabajo

Si ha creado una nueva conexión en lugar de editar la conexión existente, después de probar para asegurarse de que la nueva conexión HTTP funciona, actualice la conexión en cada libro de trabajo que use la extensión de análisis de Rserve.Puede hacerlo manualmente siguiendo los pasos de en la Ayuda de Desktop y creación web, o bien automatizar el proceso mediante el método de la API [Actualizar la extensión de análisis para el libro de trabajo](https://help.tableau.com/current/api/rest_api/es-es/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection).