---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ecba3b2394ad3f039ae2fa04652e53b038bbb684e915811b2d8e759eb4e5d7d
title: Información general sobre el administrador del servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/admin.md
canonical_url: https://help.tableau.com/current/server/es-es/admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb26376fb748c493c30e031a1f0e0ad19a5e7b8d943ba9aff6cda87b960cef49
description: Overview of planning, deploying, tuning, and managing Tableau Server within your IT infrastructure.
---
[Saltar al contenido principal](#main-content)

# Información general sobre el administrador del servidor

Tableau Server en Windows se integra con varios componentes de la infraestructura de TI para proporcionar unas capacidades exclusivas de análisis de datos de autoservicio para sus usuarios.Es importante que, como administrador del servidor, comprenda cómo se ajusta Tableau Server a su infraestructura de TI.

En los temas de esta sección, se ofrece información sobre cómo planificar, implementar, ajustar y administrar Tableau Server.

Si está implementando Tableau Server como parte de un intento más amplio por transformar su organización en una cultura basada en los datos, consulte [Tableau Blueprint](https://help.tableau.com/current/blueprint/es-es/bp_overview.htm).Tableau Blueprint es una guía en la que se indica paso a paso cómo convertirse en una organización basada en los datos, independientemente de si su organización no tiene experiencia en lo que respecta a la moderna analítica moderna de autoservicio o de si ya la ha implementado y necesita ampliarla, profundizar y escalar el uso de datos.

En este tema se proporciona una breve descripción de cómo abordar Tableau Server y cómo interactúa con su infraestructura de TI existente.

¿Busca Tableau Server en Linux?Consulte [Descripción general sobre el administrador de servidor.](https://help.tableau.com/current/server-linux/es-es/admin.htm "Abre el tema en una nueva pestaña del navegador")

## Validar su plan de implementación del servidor

Antes de comprometerse a instalar una implementación de Tableau Server nueva en su organización, asegúrese de evaluar detenidamente sus opciones. Para la mayoría de las organizaciones, Tableau Cloud proporcionará una solución de análisis más fiable, eficiente y rentable en comparación con un Tableau Server autohospedado. Para obtener más información sobre la viabilidad de Tableau Cloud para su organización, consulte esta entrada del blog, [¿Debo mover mis análisis a la nube?](https://www.tableau.com/es-es/blog/should-i-move-my-analytics-cloud)

¿Ya ejecuta Tableau Server y quiere migrar a Tableau Cloud? Consulte [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm).

## Visión general de la arquitectura

Tableau Server es un conjunto de procesos que funcionan de manera conjunta con el objetivo de proporcionar una completa plataforma de análisis autoservicio para sus usuarios.En el siguiente diagrama se muestra una vista general de la arquitectura de Tableau Server.

![Un diagrama de las opciones de implementación de Tableau Server, que ilustra componentes como servicios de datos y análisis.](/tableau/current/es-es/server/es-es/Img/server_admin_intro_arch.png)

Muchos procesos de servidor (que aparecen en color azul arriba) funcionan de manera conjunta para ofrecer servicios en distintos niveles.El proceso de puerta de enlace es el componente que redirige el tráfico de todos los clientes de Tableau a los nodos de servidor disponibles de un clúster.

Los servicios de datos son una agrupación lógica de servicios que proporcionan datos actualizados, administración de metadatos compartidos, fuentes de datos controladas y datos en memoria.Los procesos subyacentes que impulsan los servicios de datos son los del componente de segundo plano, Data Server y el motor de datos.

Los servicios de análisis, que constan de los procesos de VizQL y el servidor de caché, proporcionan servicios de análisis y visualización para los usuarios, así como servicios de guardado en caché.

Los servicios de uso compartido y colaboración, y administración de contenido utilizan el proceso del servidor de aplicaciones.Las funciones básicas de Tableau Server, como el inicio de sesión de usuario, la administración de contenido (proyectos, sitios, permisos, etc.) y las actividades de administración, las proporciona el proceso del servidor de aplicaciones.

Todos los servicios mencionados utilizan el proceso de repositorio y se basan en él. Este contiene datos relacionales y estructurados, como metadatos, permisos, libros de trabajo, extractos de datos, información de usuarios y otros datos.El proceso de almacén de archivos permite la redundancia de archivos de extractos de datos en el clúster y garantiza que los extractos están disponibles a nivel local en todos los nodos del clúster.Bajo cargas más intensas, los archivos de extractos están disponibles localmente en el clúster para lograr un procesamiento y una representación más rápidos.

La arquitectura de Tableau es flexible, lo que le permite ejecutar la plataforma prácticamente en cualquier lugar.Puede instalar Tableau Server localmente, en su nube o centro de datos privados, en Amazon EC2, en Google Cloud Platform o en MS Azure.La plataforma de análisis de Tableau también puede ejecutarse en plataformas de virtualización.Le recomendamos que siga los procedimientos recomendados para cada plataforma de virtualización a fin de garantizar que obtiene el mejor rendimiento de Tableau Server.

## Tableau y sus datos

Cuando instale Tableau Server en su organización, se convertirá en un componente fundamental del proceso de análisis de datos que necesitan sus usuarios.Resulta fundamental comprender cómo interactúa Tableau Server con sus datos empresariales.En concreto, Tableau Server puede almacenar extractos de datos en su organización.Asimismo, puede conectarse a fuentes de datos en tiempo real.La manera en la que decida proporcionar los datos a sus usuarios de Tableau estará determinada por ciertas variables: el tipo de fuente de datos, el caso del usuario, los requisitos de rendimiento y acceso, y las condiciones de la infraestructura.

Tableau Server no se ha diseñado como un servidor de almacén de datos en el que se alojan archivos de datos nativos y estáticos.De hecho, usar Tableau Server como un almacén de datos tradicional supondría infrautilizar su inversión.En su lugar, en lo que respecta al almacenamiento de los datos, recomendamos alojar los extractos de datos optimizados en Tableau Server.Aunque un extracto de datos suele ser un subconjunto de una fuente de datos mayor de la organización, también se pueden crear extracciones de fuentes de datos sobrecargadas durante las horas laborables si se [programa la actualización de la extracción](https://help.tableau.com/current/server/es-es/publish.htm) para las horas no laborables.

Los extractos también resultan útiles para el modelado de datos o para permitir una creación de visualizaciones de alto rendimiento.Por ejemplo, para mejorar la creación de visualizaciones y el rendimiento de interacción, podría optimizar los extractos filtrando los datos de la fuente para que queden solo los campos esenciales para un determinado departamento o proyecto.Las extracciones pueden necesitar usar muchos recursos.Si su organización tiene previsto realizar un uso intensivo de las extracciones, consulte el tema [Optimización de extracciones](https://help.tableau.com/current/server/es-es/perf_optimize_extracts.htm).

Tableau Server también ofrece un acceso directo y autorizado a fuentes de datos en tiempo real, lo que permite a los usuarios crear y ejecutar consultas filtradas complejas con diversas fuentes de datos conectadas como referencia.Para este caso, Tableau requiere un acceso de red de alto rendimiento a las fuentes de datos de su organización y a aquellas en la nube.Tableau Server y las fuentes de datos de objetivo también deben tener el tamaño adecuado para hacer frente a la carga de procesamiento que requieren las operaciones de datos complejas y de gran volumen.Puede optimizar el rendimiento para las conexiones de datos en tiempo real guardando configuraciones en caché y especificando comandos iniciales de SQL.

## Acceso de usuarios

Tableau Server también es una plataforma de colaboración basada en la web, a la que los usuarios se conectan para compartir y ver visualizaciones de datos y fuentes de datos desde diversos dispositivos, e interactuar con ellas.Esto significa que Tableau Server debe estar accesible para los usuarios de Tableau dentro de su red local protegida.También puede extender el acceso a las visualizaciones de datos a Tableau Desktop, Tableau Mobile y usuarios web autenticados que sean externos a su organización.

Tableau Server se integra con las siguientes soluciones de [autenticación](https://help.tableau.com/current/server/es-es/security_auth.htm) de usuarios: Active Directory, SAML, OpenId y Kerberos.

## ¿Dónde debo instalar Tableau Server en mi red?

Debido al carácter altamente confidencial de la mayoría de los datos que las organizaciones administran con Tableau Server, y al hecho de que Tableau Server requiere el acceso a almacenes de datos internos, esta solución debe ejecutarse dentro de una red protegida.El acceso autenticado desde Internet está configurado para conectarse a Tableau Server mediante un [proxy inverso](https://help.tableau.com/current/server/es-es/proxy.htm) o una solución VPN.

![Un diagrama que ilustra cómo los datos se mueven desde Internet a Tableau a través de una red.](/tableau/current/es-es/server/es-es/Img/server_admin_intro_network.png)

Algunas organizaciones incrustan vistas de Tableau en páginas web públicas o, para usuarios internos, en servidores Web genéricos de la red interna.

Tableau Server se puede configurar para que admita aquellos casos con acceso autenticado o anónimo.Para el acceso autorizado, en el que los usuarios solo pueden ver los datos subyacentes para los que tengan permiso, puede configurar vales de confianza con un servidor Web genérico.En este caso, Tableau Server autoriza el acceso a los datos subyacentes en una vista incrustada.Este sistema le permite alojar visualizaciones de datos interactivos en un servidor Web en una zona desmilitarizada o fuera de la red protegida.

Para el acceso anónimo a vistas de Tableau incrustadas, debe habilitar "[usuario invitado](https://help.tableau.com/current/server/es-es/users_guest.htm)" para Tableau Server.Para ello, también deberá contar con tantas licencias de Tableau Server como el número de núcleos que esté ejecutando, en lugar de un modelo de usuario con nombre (interaccionador).

## Tamaño y escalabilidad

En función del tamaño y del uso de los datos de su organización, puede ampliar o reducir Tableau Server.A medida que ajuste el servidor, también podrá asignar recursos de forma selectiva para cumplir sus requisitos de usuarios y datos.

Cuando amplía Tableau Server, añade recursos de hardware a un servidor único.Por ejemplo, podría aumentar la memoria y la potencia de procesamiento del equipo en el que se ejecuta Tableau Server.

Cuando reduce Tableau Server, añade equipos (o nodos).Para crear una implementación de alta disponibilidad con conmutación tras error, necesita al menos tres nodos.Por ejemplo, podría ejecutar los procesos de servidor que hagan un uso intensivo de la CPU en dos nodos y usar el tercero para los servicios de controlador de coordinación y puerta de enlace.

Tanto si lo amplía como si lo reduce, puede asignar recursos de forma selectiva configurando el número y el tipo de procesos de servidor que se ejecutan.Si su organización cuenta con muchos datos y crea numerosos extractos de datos, puede aumentar el número de procesos que se encargan de actualizar y almacenar extractos.De manera alternativa, si su organización desea optimizarse para cargas de usuario intensivas, puede aumentar el número de procesos encargados de responder a las solicitudes de los usuarios.Además, puede integrar Tableau Server en equilibradores de carga de red estándares del sector a fin de optimizar aún más el servidor para las solicitudes de los usuarios.

## Modelo de administración de Tableau Server

Tableau Server se ha diseñado para admitir un sistema de administración con dos administradores de alto nivel: administrador de servidor y administrador de sitio.En las organizaciones pequeñas, estas funciones las puede asumir la misma persona o equipo, pero en las más grandes, a menudo se dividen.

En este modelo, los administradores de servidor son profesionales de TI que mantienen e implementan soluciones de servidor heterogéneas.Entre las áreas esenciales para los administradores de servidor se pueden incluir las redes, el mantenimiento y el ajuste del hardware, la seguridad y el acceso, y la administración de usuarios y servicios de directorio.Las herramientas y la documentación que incluimos con Tableau Server para el administrador de servidor abarcan estas áreas informáticas de servidor básicas.

El administrador de sitio, por su parte, es un rol administrativo específico de implementaciones de Tableau Server o Tableau Cloud.El administrador de sitio de Tableau se encarga principalmente de los contenidos de datos.Este administra usuarios y su acceso a los proyectos, libros de trabajo y fuentes de datos.Para obtener más información sobre los sitios y cómo planificar su implementación para ellos, consulte [¿Qué es un sitio?](https://help.tableau.com/current/server/es-es/sites.htm)

## Funciones administrativas

En algunas organizaciones pequeñas, un solo administrador puede administrar la totalidad de Tableau Server.Sin embargo, para las organizaciones empresariales más grandes, Tableau Server suele necesitar al menos tres funciones administrativas asignadas.

### Administrador de Tableau Server

El administrador de Tableau Server tiene acceso a páginas administrativas para crear y editar sitios, agregar usuarios y establecer roles, además de tareas relacionadas con el contenido una vez completada la instalación de Tableau Server.El administrador de Tableau Server también crea y gestiona otros administradores de servidores y sitios, que a su vez pueden administrar sitios, grupos de usuarios y proyectos.

Para obtener información sobre cómo iniciar sesión en Tableau Server como administrador de Tableau Server, consulte [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server/es-es/sign_in_server_admin.htm).

### Administrador de TSM

Tableau Services Manager (TSM) es una herramienta que ofrece a los administradores de servidores opciones basadas en la línea de comandos y en la web para instalar, actualizar, configurar y mantener Tableau Server.El administrador de TSM instala el servidor y realiza tareas administrativas relacionadas con el servidor, como realizar copias de seguridad de los datos del servidor, restaurar copias de seguridad, crear archivos de registro y administrar clústeres de varios nodos.

El administrador de TSM debe ser administrador en el equipo local.Consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).

Las tareas habituales realizadas por el administrador de TSM incluyen:

- Configuración inicial de Tableau Server tras la instalación
- Administración continua de la configuración (por ejemplo, editar los ajustes o cambiar la topología de servidores)
- Ejecución de tareas administrativas (copias de seguridad, restauraciones, ziplogs, etc.)

Para obtener más información sobre TSM, consulte [Introducción a Tableau Services Manager](https://help.tableau.com/current/server/es-es/tsm_overview.htm).

### Administrador del portal de Tableau

Un rol administrativo importante en una implementación de Tableau Server es el administrador del Portal del cliente de Tableau.El administrador del portal administra las licencias y las claves asociadas para la implementación de Tableau.Como administrador del portal, el primer paso es comprar licencias en el [Portal del cliente de Tableau](http://customer.tableausoftware.com/).Al comprar licencias, el portal devolverá las claves de producto correspondientes.Para renovar su licencia, visite la página web de [Renovación de Tableau](https://www.tableau.com/es-es/support/renew).

Tableau tiene varios productos (por ejemplo, Tableau Desktop, Server, Prep Builder, etc.).Cada uno de los productos de Tableau requiere que active las licencias actualizando el software de Tableau con las claves de producto que se compran y almacenan en el Portal del cliente de Tableau.Como administrador encargado de activar licencias de Tableau, es importante que comprenda la relación entre licencias y claves.Consulte [Conocer los modelos de licencia y las claves de producto](https://help.tableau.com/current/server/es-es/license_product_keys.htm).

## Herramientas de administración

Tableau Server incluye diversos conjuntos de herramientas para administrar el sistema:

- **Página de administradores de Tableau Server**: Se trata del sitio de administración basado en web que está instalado en cada instancia de Tableau Server.Las tareas que se llevan a cabo en la página de administradores son tareas diarias para los administradores de servidor y sitio.Entre las tareas relativas al servidor se incluye la creación de sitios y cuentas de administradores de sitios, la importación opcional de usuarios, la configuración de la sincronización con los servicios de directorio, la configuración de programas de actualización de extracto, la supervisión del rendimiento y el uso del servidor, y otras opciones de configuración globales.
    
    Entre las tareas relativas a sitios se incluye la administración de contenido y asignación de permisos, la ejecución de actualizaciones de extracto, la creación de grupos y proyectos, la supervisión de la actividad del sitio, la adición opcional de usuarios y otras tareas relacionadas con el contenido.
    
    Consulte [Navegar en las áreas de administración del entorno web de Tableau](https://help.tableau.com/current/server/es-es/navigate_admin_settings.htm).
    
    Los permisos necesarios para la página de administradores de Tableau Server se basan en los roles en el sitio.Los roles en el sitio se generan y administran desde Tableau Server.
- [Referencia de la línea de comandos de tsm](https://help.tableau.com/current/server/es-es/tsm.htm): se trata de la interfaz principal para definir la configuración de todos los servidores.Una vez definidas inicialmente, las configuraciones realizadas con la CLI de TSM rara vez vuelven a revisarse.Por ejemplo: SSL, suscripciones, caché de datos, cuenta de servicios, alertas SMTP, autenticación de usuarios y configuración de inicio de sesión único son aspectos que se llevan a cabo con la CLI de TSM.
- También puede [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
- **[tabcmd](https://help.tableau.com/current/server/es-es/tabcmd.htm)**: puede usar la utilidad de línea de comandos tabcmd en un equipo Linux o Windows con el fin de crear scripts para automatizar las tareas administrativas de sus sitios de Tableau Server.Por ejemplo, use tabcmd para crear o eliminar usuarios, proyectos y grupos.
- **[API de REST](https://community.tableau.com/s/topic/0TO4T000000QFAxWAO/rest-api)**: con la API de REST de Tableau Server puede administrar y modificar los recursos de Tableau Server mediante programación, a través de HTTP.La API le permite acceder fácilmente a funciones de fuentes de datos, proyectos, libros de trabajo, usuarios del sitio y sitios en un servidor de Tableau.Este acceso se puede usar para crear sus propias aplicaciones personalizadas o para preparar scripts de interacciones con recursos de Tableau Server.

## Seguridad

Tableau Server, un servidor de aplicaciones que se conecta a datos que pueden ser muy confidenciales, admite e implementa diversos estándares de seguridad del sector.Nuestra documentación de administración del servidor incluye los procedimientos recomendados y la implementación para la autenticación de usuarios, autorización, seguridad de datos y seguridad de red.Aunque nuestra instalación predeterminada es segura por su diseño, también recomendamos seguir la [lista de comprobación de mejora de la seguridad](https://help.tableau.com/current/server/es-es/security_harden.htm) para proteger aún más la implementación.

Para obtener más información sobre el cumplimiento de auditorías de seguridad, informes de vulnerabilidad y otros recursos de seguridad, visite [http://www.tableau.com/es-es/security](http://www.tableau.com/es-es/security).