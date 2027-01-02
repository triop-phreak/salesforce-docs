---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b2039d237dfa17846f27d0a665936ee53bb09e843d33651f4c6ba52418f270d
title: Guía de migración manual de Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98519a427bf1e420d51b157e55e328b32d4a3ed1266c7d444fc8a9809917a882
description: Esta guía explica cómo migrar manualmente su implementación de Tableau Server a Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Guía de migración manual de Tableau Cloud

Esta guía explica cómo migrar manualmente su implementación de Tableau Server a Tableau Cloud.En pocas palabras, esta guía es útil para los administradores que ejecutan Tableau Server con menos de 100 usuarios y que se sienten cómodos con un proceso de migración de autoservicio totalmente manual.

Si tiene muchos más usuarios y sus requisitos de datos son más complejos, puede beneficiarse de trabajar con [servicios profesionales o un socio de migración experimentado](https://www.tableau.com/es-es/solutions/tableau-migration) para migrar a Tableau Cloud.Más abajo, este tema incluye orientación sobre cómo planificar su migración.

Pero primero, asegurémonos de que comprende por qué migrar a Tableau Cloud es probablemente la decisión inteligente para su organización.

## Por qué la migración puede tener sentido

Si ejecuta un solo Tableau Server para un pequeño grupo de usuarios, es casi imposible no ahorrar tiempo y dinero al trasladar su operación a Tableau Cloud.La ventaja fácil de migrar a Tableau Cloud es el ahorro de tiempo, que tiende a ser escaso para la mayoría de nosotros.Y si usted es un científico o analista de datos que, de buenas a primeras, se encontró ejecutando inesperadamente una instalación de Tableau Server, migre y vuelva a sus datos.

¿Qué pasa con las organizaciones más grandes?Si su organización supera los 100 usuarios, sin duda también se beneficiará del ahorro de costos y tiempo a escala.Tableau Cloud está diseñado para manejar grandes organizaciones, pero esta guía no lo es.Si desea migrar una organización más grande, consulte [Migración a la nube de Tableau](https://www.tableau.com/es-es/solutions/tableau-migration) donde puede obtener más información sobre cómo trabajar con servicios profesionales o un socio de migración con experiencia.

Para muchas organizaciones, Tableau Cloud será más rápido y más fiable, con menos molestias que cualquier otro método que siga para mantener su Tableau Server en marcha.Nunca tendrá que enfrentarse a otra actualización importante del servidor, ni siquiera a una actualización de versión de mantenimiento que, como sabe, en realidad es solo una actualización enmascarada con otro nombre.Tableau Cloud siempre ejecuta la versión más reciente, con las funcionalidades más actualizadas.La fiabilidad y el rendimiento están integrados en el servicio.Después del proceso de migración, dedicará su tiempo con Tableau Cloud a administrar usuarios y datos.Eso es todo.No solucionará errores de servicio ni combinará registros. Además, se acabó el reiniciar constantemente.

Trabaje con su administrador de cuentas para calcular los costes de soporte a sus usuarios.Cuando evalúe el coste total, recuerde que la métrica única de gastos de licencias por usuario no proporciona una comparación de manzanas con manzanas entre SAAS y el autohospedaje de un servidor.Esta comparación se empobrece especialmente si no incluye el tiempo dedicado a administrar Tableau Server y el coste de capital de actualizar o arrendar hardware.El coste anual de operar un solo servidor en la nube puede ser de más de 10 000 dólares al año.Y, por supuesto, cualquier análisis debe incluir sus costes de mano de obra de mantenimiento, actualizaciones periódicas y solución de problemas.

### Sumérgete más

- Para obtener una evaluación rápida y relevante de la migración a Tableau Cloud, consulte la publicación del blog [¿Debería trasladar mis análisis a Tableau Cloud?](https://www.tableau.com/es-es/blog/should-i-move-my-analytics-cloud)
- Para obtener más información sobre las ventajas de pasar de un entorno local o autohospedado a Tableau Cloud, consulte el artículo de investigación de GigaOm, [Resumen de decisiones de CxO: Plataformas de inteligencia empresarial SaaS](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms).
- Para ver un estudio de caso que detalla los ahorros en los costes y la mejora del rendimiento en el mundo real, consulte [La migración de Splunk a Tableau Cloud elimina la sobrecarga de administración del servidor e impulsa un mejor rendimiento del dashboard](https://www.tableau.com/es-es/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead).

## Momentos en los que la migración no tiene sentido

La siguiente lista describe escenarios en los que puede continuar administrando su propia instancia de Tableau Server en lugar de migrar.Estamos comprometidos con la mejora continua de Tableau Cloud y actualizaremos esta lista a medida que lancemos nuevas funcionalidades para reducir estas diferencias.Sin embargo, es importante que verifique que Tableau Cloud cumpla con sus requisitos antes de decidir migrar.Asegúrese de validar sus requisitos antes de continuar con una migración.

- **Regulación y residencia de datos:** su negocio opera en un espacio que debe cumplir con un requisito regulatorio (como FedRAMP, PCI, etc.) o de residencia de datos que Tableau Cloud aún no cumple.[Revise nuestra lista de cumplimientos actuales](https://compliance.salesforce.com/en/services/tableau-cloud) y vuelva a consultarla con frecuencia para saber cuándo estarán disponibles nuevas certificaciones.
- **Fuentes de datos:** su organización depende de una solución de datos que no funciona con Tableau Cloud, no es compatible con Tableau Bridge o está más allá del alcance de su propiedad para extraer de una manera compatible.Ejemplos de dichas fuentes de datos incluyen fuentes de datos de cubo, conectores personalizados, archivos de conectores de Tableau empaquetados (.taco), entre otros.El siguiente tema, [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm), trata las diferentes fuentes de datos admitidas y las opciones disponibles en Tableau Cloud.También puede descargar gratis la [Evaluación de preparación técnica de la migración a Tableau Cloud](https://exchange.tableau.com/es-es/products/921) para ver qué fuentes de datos está utilizando actualmente y si son compatibles con Tableau Cloud.
- **Capacidad del sitio:** si tiene más de 1 TB de datos, eche un vistazo a [Advanced Management para Tableau Cloud](https://help.tableau.com/current/online/es-es/itm_intro.htm).De lo contrario, consulte [Capacidad del sitio en la nube de Tableau](https://help.tableau.com/current/online/es-es/to_site_capacity.htm) para optimizar cualquier consolidación necesaria.El [Evaluación de preparación técnica de la migración a Tableau Cloud](https://exchange.tableau.com/es-es/products/921) puede ayudarle a identificar activos que requerirán consolidación.
- **Autenticación:** si requiere LDAP para un almacén de identidades externo, autenticación Kerberos o autenticación delegada Kerberos.
- **Administración de datos:** los flujos de Tableau Prep no son compatibles con Tableau Bridge.Si necesita actualizaciones de datos automatizadas con flujos de Tableau Prep para datos detrás de una red privada, consulte [Cómo ejecutar flujos de Tableau Prep Conductor con datos locales en Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=es-es).Los flujos de Tableau Prep que usan Python tampoco son compatibles con Tableau Bridge.

## ¿Quién debe leer esta guía?

Esta guía está escrita para la persona o el equipo de personas que realizarán la migración a Tableau Cloud.La guía está diseñada para instalaciones de Tableau Server que tienen 100 usuarios o menos.Esta guía proporciona un proceso manual paso a paso para que su organización pase de Tableau Server a un sitio completamente funcional en Tableau Cloud en una semana o dos.

Después de migrar y crear la funcionalidad administrativa principal (identidad/usuario, configuración del sitio, autenticación, conexión de datos, etc.) en Tableau Cloud, la mayor parte de la migración de contenido se puede compartir con los Creator de su organización.Un Creator es un usuario que tiene una licencia basada en el rol Creator.Según sus objetivos, usted (el administrador) o sus Creator pueden migrar contenido.Por este motivo, hemos creado una parte del contenido relacionado con la migración que puede señalar a sus Creator.Los usuarios que migran contenido deben tener una licencia Creator y acceso a [Tableau Desktop](https://www.tableau.com/es-es/products/desktop).Si los creadores van a migrar flujos de Tableau Prep, también deben tener instalado Tableau Prep Builder.

## Después de la migración

En esta guía, haremos todo lo posible para cubrir la mayor parte posible de la plataforma Tableau Cloud, pero hay algunas funcionalidades que los administradores no pueden configurar en nombre de sus usuarios finales.Los usuarios deberán realizar algunas actualizaciones en su contenido después de que se complete la migración.También hay algunas funciones que es mejor volver a crear en Tableau Cloud con la ventaja de usar la funcionalidad nativa de la nube.

### Diferencias de funcionalidades en Tableau Cloud

Como se mencionó anteriormente, ejecutar Tableau Cloud en lugar de administrar su propio Tableau Server requiere mucho menos trabajo desde una perspectiva administrativa.Puede encontrar una lista resumida de las diferencias de las funcionalidades en el tema de ayuda en línea de Tableau Server, _Consideraciones técnicas para realizar la migración de Tableau Server a Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/es-es/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/migrate_server_to_cloud_overview.htm)).A continuación se muestran algunos de los elementos más comunes.

- En Tableau Cloud, como administrador, no tiene acceso directo al _Repositorio de Tableau Server_ ([Windows](https://help.tableau.com/current/server/es-es/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/server_process_repository.htm)).En cambio, puede usar [Información de administración](https://help.tableau.com/current/online/es-es/adminview_insights_manage.htm) para comprender lo que sucede en su entorno de Tableau, incluido el estado actual de la licencia y el rendimiento.
- El acceso para invitados no está disponible en Tableau Cloud.Utilice[Aplicaciones conectadas](https://help.tableau.com/current/online/es-es/connected_apps.htm) para ampliar el acceso.
- Si bien no se admite la capacidad total de fuentes personalizadas, hay un conjunto de fuentes de Google disponibles para usar con contenido publicado.
- Tableau Cloud utiliza un modelo de inquilino y sitio para la administración.Con [Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_intro.htm), puede crear varios sitios en su inquilino, de manera similar a como lo hace en Tableau Server.De forma predeterminada, puede crear hasta 3 sitios de Tableau Cloud.Esta capacidad aumenta según la edición de Tableau que compre: hasta 10 sitios con [Enterprise](https://help.tableau.com/current/online/es-es/to_tab_enterprise_features.htm) y un máximo de 50 sitios con [Tableau+](https://help.tableau.com/current/online/es-es/to_tab_plus_features.htm).

Ejecute la [Evaluación de preparación técnica de la migración a Tableau Cloud](https://exchange.tableau.com/es-es/products/921) para comprender si hay casos de uso que deban adaptarse antes de migrar a Tableau Cloud.

### Tareas que deben completar los usuarios finales

Hay algunas funcionalidades que los administradores no pueden configurar en nombre de sus usuarios finales o que requieren una reconfiguración manual.Hemos creado una lista completa disponible por separado como [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm) para que pueda compartirla directamente con sus usuarios, pero estas tareas incluyen:

- Webhooks
- Incorporación de actualizaciones de soluciones
- Actualizar scripts de la API de REST
- Configurar extensiones de análisis

## Compatibilidad de versiones

 Como regla general, nuestra documentación se basa en versiones recientes a actuales de Tableau Server, pero debido a que el proceso cubierto en esta guía no es una migración programática o automatizada, no prevemos problemas con la migración desde versiones anteriores de Tableau Server a Tableau Cloud.Estrictamente hablando, el proceso en esta guía está más relacionada con los puertos que con la migración en lo que respecta a las configuraciones administrativas.

## Licencias

Tableau Cloud utiliza licencias de suscripción basadas en usuarios.Tableau Server admite licencias de suscripción basadas en usuarios y modelos de precios heredados.Si tiene un modelo de licencia diferente (anterior), contacte con su equipo de cuentas de Tableau para convertir su licencia a una suscripción basada en usuarios.

## Soporte adicional

Después de leer este material, puede decidir que prefiere no realizar una migración manual usted mismo y prefiere dejarlo en manos de un experto.Si es así, contacte con uno de nuestros [socios de migración experimentados](https://www.tableau.com/es-es/solutions/tableau-migration#partners) para saber cómo pueden ayudarlo a agilizar la migración a Tableau Cloud.

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)