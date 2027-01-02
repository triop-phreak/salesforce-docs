---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8849dae7badedb8d1e75174269e9f5569ee657978e939234b20d0fe77dbb586b
title: Configurar su sitio para Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e754840836fe27d712d70e927d747b7ffbffaa79b380bc5b7ea8e7aad0d3b9fa
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configurar su sitio para Tableau Pulse

Tableau Pulse proporciona a los usuarios información personalizada sobre las métricas que les importan, directamente en su flujo de trabajo.Los usuarios con un rol en el sitio de Creator, Explorer del administrador de sitio o Explorer (puede publicar) pueden agregar definiciones de métricas y todos los usuarios pueden seguir las métricas para descubrir información valiosa y conocer los cambios en los datos.Para obtener información sobre definiciones, métricas y cómo crearlas, consulte [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm).Para obtener información sobre cómo los espectadores interactúan con las métricas, consulte [Explorar métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm).

![Página de inicio de Pulse](/tableau/current/es-es/online/es-es/Img/pulse_home.png)

Los usuarios que siguen las métricas reciben resúmenes periódicos con información sobre sus datos por correo electrónico o en Slack.Tableau Pulse permite a los usuarios que no acceden regularmente a Tableau comprender sus datos sin abandonar los lugares donde normalmente trabajan.Si estos usuarios desean obtener más información, pueden visitar una métrica en Tableau Cloud para participar en un análisis de datos guiado de autoservicio y ver cómo los diferentes factores impactan sus datos.

## Implementar Tableau Pulse en su sitio

La configuración del sitio para implementar Tableau Pulse está desactivada de forma predeterminada.Cuando implementa Tableau Pulse, puede optar por activarlo para un único grupo de usuarios o para todos los usuarios de su sitio.Puede que desee disponer de una implementación controlada de Tableau Pulse y activarla para un solo grupo de forma que un subconjunto de usuarios pueda explorarla y evaluarla antes de ponerla a disposición de toda su organización.Para aprender a crear un grupo de usuarios para Tableau Pulse, consulte [Crear un grupo y añadirle usuarios](https://help.tableau.com/current/online/es-es/to_add_users_groups.htm).

Para implementar Tableau Pulse, visite la página de configuración de su sitio.

1. En el menú de navegación principal de Tableau Cloud, seleccione Configuración.
2. En Tableau Pulse > Implementación, seleccione Activar Tableau Pulse.
3. Elija si desea activar Tableau Pulse para todos los usuarios o para un grupo específico.
4. Si prefiere limitar Tableau Pulse a un grupo, seleccione el grupo.
5. Seleccione Guardar.

Los usuarios sin acceso recibirán un mensaje informativo si visitan una URL de Tableau Pulse.Además, si limita Tableau Pulse a un grupo, ese grupo será el único disponible cuando busque seguidores para añadirlos, incluso si esos mismos usuarios forman parte de un grupo diferente.

### Disponibilidad de la API de Tableau Pulse

No se puede limitar Tableau Pulse a un grupo específico en el nivel de API externa.Si la configuración del sitio está completamente desactivada, la API no permitirá que los usuarios accedan a Tableau Pulse.Si la configuración del sitio para Tableau Pulse está activada, todos los usuarios podrán acceder a la aplicación cuando se la llame a través de la API (por ejemplo, en escenarios integrados), independientemente de si la configuración la limita a un grupo específico.Para obtener más información sobre cómo utilizar la API para Tableau Pulse, consulte [Insertar Tableau Pulse](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_pulse.html) y [Métodos de la API de REST para Tableau Pulse](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_pulse.htm).

### Detener resúmenes que persisten para usuarios sin acceso

Una vez que implementa Tableau Pulse por primera vez, los servicios que consultan fuentes de datos y envían resúmenes de métricas continúan ejecutándose independientemente de que la configuración del sitio esté activada o desactivada.La configuración del sitio controla si Tableau Pulse aparece en el menú de navegación y si los usuarios pueden acceder a la página de inicio de Tableau Pulse y a las páginas de métricas individuales.

Dado que los servicios de Tableau Pulse continúan ejecutándose, todos los usuarios que tenían acceso previamente y que seguían métricas recibirán resúmenes de esas métricas, incluso si restringe el acceso a un grupo del que no forman parte o elimina a esos usuarios del grupo con acceso a Tableau Pulse.Si estos usuarios intentan abrir los enlaces a las métricas que se envían en los resúmenes, recibirán un aviso de que no tienen acceso a Tableau Pulse y no podrán dejar de seguir esas métricas.

Para evitar que los usuarios que no pueden acceder a Tableau Pulse reciban resúmenes, elimine a esos usuarios de las métricas que siguen.Es necesario que lo haga antes de desactivar Tableau Pulse o de limitarlo a un conjunto más pequeño de usuarios, para que estos usuarios no reciban resúmenes con enlaces a métricas a las que no pueden acceder.

## Configurar el sitio

Como administrador de Tableau, puede ayudar a sus usuarios a aprovechar Tableau Pulse al máximo.Antes de que sus usuarios comiencen, verifique que los datos requeridos para las métricas estén disponibles y active funcionalidades opcionales:

- Verifique que haya fuentes de datos publicadas en su sitio para que los usuarios puedan crear métricas.Para obtener más información sobre los requisitos de datos específicos para métricas, consulte [Configurar sus datos para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_data_source_requirements.htm).Para asegurarse de que los usuarios puedan acceder a los datos, consulte [Descripción de la gobernanza de Tableau Pulse](#permissons).
- Conecte su sitio de Tableau con Slack si desea que sus usuarios reciban resúmenes de Tableau Pulse en Slack.Para obtener más información, consulte [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/online/es-es/slack_admin.htm).
- Active IA en Tableau si desea que sus usuarios vean resúmenes de información personalizados.Para obtener más información, consulte [IA en Tableau para Tableau Pulse](#tableau-ai).

La funcionalidad heredada Métricas se retiró de Tableau Cloud en febrero de 2024.Las métricas heredadas de su sitio no se trasladarán a Tableau Pulse.Si tiene métricas heredadas que desea conservar, anote la fuente de datos, la medida y la dimensión Tiempo, y luego vuelva a crearlas en Tableau Pulse.Para obtener más información sobre las métricas heredadas, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).

## Descripción de la gobernanza de Tableau Pulse

Una combinación de configuraciones y permisos controlan el acceso a Tableau Pulse y sus funcionalidades.

- La configuración del sitio controla la capacidad de acceder a Tableau Pulse y ver las funcionalidades que utilizan IA generativa.Consulte [Implementar Tableau Pulse en su sitio](#site-setting) y [IA en Tableau para Tableau Pulse](#tableau-ai).
- Los permisos para las fuentes de datos y la autenticación de los datos en sí controlan la capacidad de ver métricas y crear definiciones de métricas.Consulte [Permisos para ver métricas](#permissions-viewing).
- La configuración de las definiciones de métricas controla quién puede editar o eliminar definiciones de métricas y objetivos.Consulte [Permisos para editar métricas y objetivos](#permissions-editing).

### Roles en el sitio y su impacto sobre el acceso a Tableau Pulse

Los usuarios deben tener el rol en el sitio de Creator, Explorer del administrador de sitio o Explorer (puede publicar) para crear, editar o eliminar definiciones de métricas en Tableau Pulse.No hay limitaciones de roles en el sitio para crear y ver métricas, seguir y agregar seguidores a las métricas, o establecer y editar objetivos para las métricas.Los usuarios que tengan roles en el sitio que no permitan realizar una acción no podrán realizarla, independientemente de los permisos que tengan otorgados.

### Permisos para ver métricas

Las métricas en Tableau Pulse no son parte de la jerarquía de contenido del proyecto en Tableau Cloud ni están regidas por permisos basados en contenido, lo que significa que no se puede negar a un usuario la capacidad de ver una métrica individual.Sin embargo, al ajustar los permisos en una fuente de datos publicada, puede controlar si los usuarios pueden ver métricas basadas en esa fuente de datos.Además, los datos que los usuarios ven al consultar una métrica respetan la seguridad a nivel de fila aplicada a la fuente de datos.

Para ver una métrica, los usuarios deben tener:

- Las capacidades de permiso Conectar y Ver para la fuente de datos publicada a la que está conectada la métrica.Para obtener más información acerca de los permisos, consulte [Capacidades y plantillas de permisos](https://help.tableau.com/current/online/es-es/permissions_capabilities.htm).
- Acceso a los datos en la fuente de datos a la que está conectada la métrica.

Tableau Pulse no solicita a los usuarios que inicien sesión en la base o la conexión de datos de la fuente de datos.En cambio, se debe cumplir una de las siguientes condiciones para que los usuarios accedan a los datos de métricas:

- La credenciales para la fuente de datos están insertadas.Para obtener más información sobre las credenciales insertadas, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/online/es-es/publishing_sharing_authentication.htm).
- Las credenciales del usuario se pasan a la fuente de datos con inicio de sesión único.
- Las credenciales del usuario se guardan para la fuente de datos.Para obtener más información, consulte [Gestionar credenciales guardadas para conexiones de datos](https://help.tableau.com/current/online/es-es/manage_stored_credentials.htm).
- La fuente de datos no requiere que el usuario se autentique para acceder a los datos.

Si los usuarios intentan ver una métrica para la que no tienen los permisos correctos, verán un mensaje que indica que la métrica no existe o que no tienen permiso para acceder a ella.

### Permisos para crear definiciones de métricas

Cualquier usuario con el rol en el sitio de Creator, Explorer del administrador de sitio o Explorer (puede publicar) puede crear definiciones de métricas.No puede negar a los usuarios la capacidad de crear definiciones; sin embargo, puede limitar las fuentes de datos a las que los usuarios pueden conectarse al crear definiciones de métricas.

Para crear una definición de métrica a partir de una fuente de datos, los usuarios deben tener la capacidad de permiso Crear definiciones de métricas para la fuente de datos.También deben tener el mismo acceso que se requiere para ver una métrica que esté conectada a esa fuente de datos.Para obtener más información, consulte [Permisos para ver métricas](#permissions-viewing).

Si desea que los usuarios puedan ver métricas basadas en una fuente de datos, pero no desea que puedan crear métricas basadas en esa fuente de datos, permita las capacidades Ver y Conectar, pero deniegue la capacidad Crear definiciones de métricas.

### Permisos para crear métricas

No hay ninguna configuración que limite quién puede crear métricas en Tableau Pulse, y no hay limitaciones de roles en el sitio para crear métricas.Se crea una nueva métrica cada vez que los usuarios filtran una métrica existente, si aún no existe una con esa combinación de filtros.Siempre que los usuarios puedan ver una métrica existente, podrán crear nuevas métricas ajustando los filtros.

### Permisos para editar métricas y objetivos

Puede ajustar la configuración de una definición de métrica para controlar quién puede editar o eliminar la definición de métrica y quién puede establecer, editar o eliminar objetivos para las métricas en función de esa definición.Tenga en cuenta que estas configuraciones no otorgarán a los usuarios la posibilidad de editar una definición si su rol en el sitio no lo permite.No es necesario agregar a los administradores de Tableau como editores, porque su rol en el sitio les otorga la capacidad de editar todas las definiciones y objetivos de métricas.Para obtener más información, consulte [Restringir la edición de definiciones, objetivos y umbrales manuales](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#edit-permissions).

## Configurar resúmenes

Puede controlar cuándo y dónde los usuarios recibirán resúmenes y alertas fuera de ciclo de Tableau Pulse.

### Limitar los canales en los que los usuarios pueden recibir resúmenes

Elija si desea permitir que los usuarios reciban resúmenes y alertas de correo electrónico, Slack o Microsoft Teams.Estos ajustes afectan a todos los usuarios de un sitio.Los usuarios también pueden desactivar los canales en sus preferencias individuales de Tableau Pulse.

1. En el menú de navegación principal de Tableau Cloud, seleccione Configuración.
2. En Tableau Pulse > Resumen, seleccione los canales en los que los usuarios pueden recibir resúmenes.
3. Seleccione Guardar.

Para que los usuarios reciban resúmenes en Slack o Microsoft Teams, debe conectar Tableau a estas aplicaciones.Para obtener más información, consulte [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/online/es-es/slack_admin.htm) y [Configurar la aplicación de Tableau para Microsoft 365](https://help.tableau.com/current/online/es-es/teams_set_up.htm).

### Establecer la hora de inicio del resumen y el programa

Puede cambiar la hora en la que Tableau Pulse comienza a generar resúmenes.También puede establecer el día de la semana y el día del mes cuando se generan los resúmenes semanales y mensuales.Esto es útil si sus datos se actualizan a una fecha u hora específica, de modo que los resúmenes de Tableau Pulse incluyan los datos más recientes.

1. En el menú de navegación principal de Tableau Cloud, seleccione Configuración.
2. En Tableau Pulse > Programación de resúmenes, para la opción Hora de inicio del resumen, seleccione una hora.La hora de inicio es cuando Tableau Pulse comienza a generar resúmenes, no la hora a la que se envían los resúmenes.Puede tomar más de una hora generar y enviar los resúmenes.
3. Para la frecuencia semanal y mensual, seleccione el día de la semana y el día del mes en que Tableau Pulse genera estos resúmenes.
4. Seleccione Guardar.

## IA en Tableau para Tableau Pulse

IA en Tableau es la tecnología de inteligencia artificial generativa de Tableau.Tableau Pulse utiliza IA en Tableau para brindar estas capacidades:

- Resúmenes personalizados de información sobre las métricas que sigue
- Mejores coincidencias semánticas en cualquier idioma para Ask Q&A
- Tableau Agent en Pulse para una exploración conversacional en profundidad de grupos de métricas y conocimientos.

Las configuraciones para estas funcionalidades están desactivadas de manera predeterminada, por lo que deberá activar cada configuración individualmente en Tableau Cloud para usarlas.

**Nota**: La configuración de IA en Tableau para Tableau Pulse es independiente de la configuración para implementar Tableau Pulse, lo que significa que activar Tableau Pulse no activará IA en Tableau.

Tableau Pulse no utiliza los datos de su sitio para entrenar su IA generativa.Cuando IA en Tableau procesa un mensaje para generar un resumen de información, el mensaje y la respuesta se olvidan.Sus datos no se almacenan fuera de Tableau y los únicos datos que IA en Tableau recopila son los comentarios voluntarios que los usuarios pueden enviar sobre sus resúmenes de conocimientos.Para obtener más información, consulte [IA generativa de Einstein para Tableau](https://help.tableau.com/current/tableau/es-es/about_tableau_gai.htm).

### Activar los resúmenes de información sobre métricas

Cuando sigue dos o más métricas, Tableau Pulse proporciona una descripción general para ayudarlo a ver rápidamente la información más reciente sobre sus métricas de interés.Cuando esté disponible, este resumen de información aparece en resúmenes y en la página de inicio de Tableau Pulse.Para obtener más información, consulte [Los resúmenes de información resaltan métricas de interés](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest).

De forma predeterminada, la configuración de IA en Tableau está desactivada en su sitio.Active esta configuración para que sus usuarios puedan ver sus resúmenes de conocimientos personalizados y obtener una descripción general rápida de los cambios importantes en sus métricas.

**Nota**: Esta funcionalidad no requiere que inicie sesión en su organización de Salesforce.

1. Desde el menú de navegación principal de Tableau Cloud, seleccione Configuración, y luego seleccione la pestaña General.
2. En IA en Tableau, seleccione Tableau Pulse: resumir información sobre métricas clave.
3. Seleccione Guardar.

**Nota**: La configuración de IA en Tableau para Tableau Pulse es independiente de la configuración para implementar Tableau Pulse, lo que significa que activar Tableau Pulse no activará IA en Tableau.

Cuando activa la configuración de IA en Tableau para Tableau Pulse, los usuarios verán un aviso que les informará que la IA generativa puede producir respuestas inexactas o dañinas.Los usuarios tienen la opción de dejar comentarios sobre la calidad de los resúmenes de información que ven seleccionando una calificación de aprobación o desaprobación.

IA en Tableau para Tableau Pulse se utiliza para generar el lenguaje de estos resúmenes de información, pero IA en Tableau no participa en la identificación de conocimientos de datos y existen comprobaciones para garantizar que no se cambien números en los resúmenes de conocimientos.Los conocimientos que encuentra Tableau Pulse se basan en los mismos tipos de modelos estadísticos utilizados para analizar datos en la experiencia de creación tradicional de Tableau.

### Activar mejores coincidencias semánticas para Ask Q&A en Tableau

Ask Q&A detecta información basándose en una única métrica y sugiere preguntas adicionales.Puede realizar preguntas que ajusten la granularidad del tiempo y aplicar filtros dimensionales para la vista de métricas actual.Por ejemplo, "Ventas en California la semana pasada", "Zoom en la tecnología" o "¿Qué pasó ayer?".Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm) y [Cómo Tableau aborda el procesamiento del lenguaje natural con preguntas y respuestas para ayudar a todo el mundo](https://www.tableau.com/es-es/blog/how-tableau-pulse-approaches-nlp-with-qa).

La opción de mejores coincidencias semánticas para Ask Q&A está desactivada para su sitio de forma predeterminada.Active esta configuración para obtener los mejores resultados semánticos cuando utilice Ask Q&A para explorar una sola métrica, en cualquier idioma.

Al activar esta configuración se mejora la coincidencia semántica para cualquier idioma cuando usa Ask Q&A.Cuando esta configuración está activada, las preguntas y los textos de información se envían a OpenAI como parte del proceso de cálculo para la coincidencia semántica.Todas las llamadas a OpenAI pasan por la [Capa de confianza de Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).

**Nota**: Esta funcionalidad no requiere que inicie sesión en su organización de Salesforce.

1. Desde el menú de navegación principal de Tableau Cloud, seleccione Configuración, y luego seleccione la pestaña General.
2. En IA en Tableau, seleccione Tableau Pulse: obtiene mejores coincidencias semánticas con información en cualquier idioma al hacer preguntas.
3. Seleccione Guardar.

**Nota**: La configuración de IA en Tableau para Tableau Pulse es independiente de la configuración para implementar Tableau Pulse, lo que significa que activar Tableau Pulse no activará IA en Tableau.

Cuando activa la configuración de IA en Tableau para Tableau Pulse, los usuarios verán un aviso que les informará que la IA generativa puede producir respuestas inexactas o dañinas.Los usuarios tienen la opción de dejar comentarios sobre la calidad de los resúmenes de información que aparecen como respuesta seleccionando una calificación de aprobación o desaprobación.

### Activar Tableau Agent en Pulse

Tableau Agent en Pulse utiliza IA en Tableau para llevar su análisis más allá de las métricas individuales y revelar conexiones entre grupos de métricas.Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm).Tableau Agent en Pulse es una funcionalidad de Tableau+. Sin embargo, puede probar Tableau Agent en Pulse de forma gratuita durante un tiempo limitado.Para obtener más información, consulte [Probar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/tableau_gai_trial.htm).

**Nota:** Enhanced Q&A (Descubrir) ha cambiado de nombre a Tableau Agent en Pulse.La funcionalidad sigue siendo la misma.Solo ha cambiado el nombre.

Tableau Agent en Pulse está desactivado en su sitio de forma predeterminada.Active esta configuración para habilitar una experiencia de preguntas y respuestas conversacionales basada en grupos de métricas en Tableau Pulse.

**Importante**: Tableau Agent en Pulse requiere que una organización de Salesforce esté conectada a Tableau Cloud.La configuración de conexión se encuentra al comienzo de la sección IA en Tableau en la configuración general de Tableau Cloud.Además, la IA generativa de Einstein en Salesforce debe configurarse para la organización de Salesforce que seleccione.

Para que Tableau Agent en Pulse esté disponible en Tableau Cloud, debe realizar cambios de configuración en Salesforce y en su sitio de Tableau Cloud.Siga las instrucciones del procedimiento de varios pasos de [Configurar sitios de Tableau Cloud para IA.](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai)

La prueba de Tableau Agent en Pulse no requiere una conexión dedicada a una organización de Salesforce.Para saber cómo iniciar la versión de prueba, consulte [Comenzar su prueba de Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/tableau_gai_trial.htm#start-trial).

1. Siga las instrucciones del tema de ayuda [Configurar sitios de Tableau Cloud para IA](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).
2. Desde el menú de navegación principal de Tableau Cloud, seleccione Configuración, y luego seleccione la pestaña General.
3. En Configuración de IA por funcionalidad, busque la fila de Tableau Agent en Pulse: Descubrir información más detallada con análisis conversacional.
4. En el menú Acciones (...), seleccione Activar.Para activar la función solo para determinados grupos de usuarios, seleccione Acceso de usuario y luego seleccione los grupos para permitir el acceso.
5. Seleccione Guardar.

**Nota**: La configuración de IA en Tableau para Tableau Pulse es independiente de la configuración para implementar Tableau Pulse, lo que significa que activar Tableau Pulse no activará IA en Tableau.

Cuando activa la configuración de IA en Tableau para Tableau Pulse, los usuarios verán un aviso que les informará que la IA generativa puede producir respuestas inexactas o dañinas.

## Desactivar la clasificación de información personalizada

La configuración de Clasificación de información personalizada está activada para su sitio de Tableau de forma predeterminada.Cuando esta configuración está activada, los usuarios pueden proporcionar comentarios positivos o negativos sobre las ideas.Luego, la plataforma de información Tableau Pulse utiliza esos comentarios para personalizar y clasificar aún más los tipos de información que muestra a un usuario.Esta configuración es independiente de la configuración para implementar Tableau Pulse.

1. Desde el menú de navegación principal de Tableau Cloud, seleccione Configuración, y luego seleccione General.
2. En Clasificación de información personalizada, seleccione Activar (Los usuarios pueden enviar comentarios para mejorar la información que reciben).
3. Seleccione Guardar.

Cuando la clasificación de información personalizada está desactivada, los usuarios no podrán enviar comentarios de aprobación o desaprobación sobre información individual.

## Solucionar problemas de métricas

Si los usuarios de su sitio no ven datos cuando crean una definición de métrica o cuando ven una métrica, es posible que haya un problema con su fuente de datos.Tenga en cuenta que si la fecha de hoy es el comienzo del período actual de la serie temporal, como el primer día del mes, el gráfico mostrará solo ese punto.Esto no es un problema con su fuente de datos.Se agregarán nuevos puntos en la serie temporal a medida que avance el período.

**Si un usuario está creando una definición de métrica y no hay datos en la vista previa:** Tableau Pulse presenta los datos de vista previa del período actual hasta la fecha.Si la medida seleccionada no tiene datos recientes, el usuario no verá una vista previa en el gráfico.Verifique la fuente de datos para comprobar que los datos se estén actualizando.

**Si un usuario está viendo una métrica que anteriormente tenía datos, pero ahora no se muestran:** compruebe si un campo utilizado por la métrica se eliminó o cambió en la fuente de datos.Edite la definición de métrica para reflejar este cambio, y todas las métricas basadas en esa definición lo reflejarán.Para obtener más información, consulte [Editar una definición de métrica](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#edit).