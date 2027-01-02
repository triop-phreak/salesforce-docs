---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0df0774b65b25e1ec3431dfee112bdbc6c82930785472c9d56c743817145b22c
title: Acerca de Advanced Management
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 050a507d31915c415ee084d98c2ad37d10afe301483f9a8fcd19db17600731dd
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Acerca de Tableau Advanced Management en Tableau Server

**Importante:** A partir del 16 de septiembre de 2024, Advanced Management ya no está disponible como opción complementaria independiente. Las capacidades de Advanced Management solo están disponibles si compró previamente Advanced Managemet o si compra ciertas ediciones con licencia: Tableau Enterprise, Tableau Cloud+, o Tableau+ Bundle (disponible para Tableau Cloud), o Tableau Enterprise o Tableau Server+ (disponible para Tableau Server).

Tableau Advanced Management es una colección de funcionalidades para Tableau Server que proporciona capacidades mejoradas de seguridad, administración y escalabilidad. Las capacidades de Advanced Management están disponibles si tiene Tableau Enterprise.

**Nota:** Tableau Advanced Managementincluye varias funciones de Tableau Server y dos herramientas instaladas por separado: Content Migration Tool de Tableau y el archivo Resource Monitoring Tool de Tableau. Para obtener más información, consulte la [tabla de funcionalidades](#feature_table) que aparece más adelante en este tema.

## Requisitos de licencia de Advanced Management

Advanced Management se licencia por implementación en Tableau Server, que puede ser basada en el usuario o en el núcleo. Una implementación incluye una licencia de instalación de Tableau Server de producción y dos licencias de instalación de Tableau Server no de producción para complementar la primera. Para obtener más información sobre la implementación, consulte la [Documentación del EULA](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172).

- Advanced Management solo se puede activar en una implementación de Tableau Server con licencia. Esto significa que su Tableau Server debe activarse primero con una clave de producto válida basada en el usuario o en el núcleo, antes de aplicar la clave de producto de Advanced Management. Para obtener más información sobre cómo adquirir las capacidades de Advanced Management y obtener la clave de producto, póngase en contacto con su administrador de cuentas.
- Cuando la clave de producto está activa y habilitada, puede utilizar todas las funciones incluidas en Advanced Management.
- Si se elimina o desactiva la clave de producto de Advanced Management, no podrá utilizar las funciones que requieren una licencia válida de Advanced Management . Los datos asociados no se borrarán. Cuando la licencia caduca, cada función puede presentar un comportamiento algo diferente. Para obtener más información sobre cada función, utilice los enlaces de la tabla siguiente.

La siguiente tabla enumera las funciones que se incluyen y que requieren una licencia válida de Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Funcionalidad</th><th>Descripción</th><th>Requisitos para utilizar la función</th><th>Versión</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/rmt-intro.htm" class="xref">Acerca de Resource Monitoring Tool de Tableau</a></td><td>Proporciona una mirada completa sobre el estado de <span class="mc-variable Variables.ProductName variable">Tableau Server</span>. <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> le permite identificar problemas que causan tiempos de carga lentos, fallos de extracción y otros problemas críticos, y puede ayudarle a abordar de forma proactiva problemas que afectan a la experiencia del usuario final.</td><td>La instalación de <span class="mc-variable Variables.ProductName variable">Tableau Server</span> que está supervisando debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponible en la versión 2019.3 y posteriores.</p><p>La compatibilidad con Linux se introdujo en la versión 2020.4.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/cmt-intro.htm" class="xref">Acerca de Content Migration Tool de Tableau</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> proporciona una manera fácil de copiar o migrar contenido entre proyectos, sitios e implementaciones de Tableau Server. Puede hacer esto entre proyectos en instalaciones diferentes de Tableau Server (por ejemplo, entre una instancia de desarrollo de Tableau Server y una instancia de producto de Tableau Server), o entre proyectos en una misma instalación.</td><td><ul><li>Tanto el Tableau Server de origen (aquel desde el que traslada el contenido) como el de destino (aquel al que traslada el contenido) deben tener una licencia válida de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</li><li>La Content Migration Tool se debe instalar en una versión de Microsoft Windows que admita .NET 4.6.1 (Windows 7 o posterior, Windows Server 2008R2 o posterior).</li></ul></td><td>Disponible en la versión 2019.3 y posteriores.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/activity_log_overview.htm" class="xref">Registro de actividad</a></td><td>El registro de actividad registra eventos en la carpeta de registros vizportal en el disco duro local para realizar análisis y auditorías.</td><td><p>El Tableau Server debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> válida.</p></td><td>Disponible en la versión 2022.3 y posteriores.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/server_external_repo.htm" class="xref">Repositorio externo de Tableau Server</a></td><td>Le permite implementar el repositorio de Tableau Server externo en Tableau Server. El repositorio de Tableau Server es una base de datos de PostgreSQL que almacena datos de todas las interacciones de usuario, actualizaciones de extracción, etc.</td><td>El Tableau Server que utiliza un repositorio externo debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>.</td><td><p>Disponible en la versión 2019.3 y posteriores.</p><p>- AWS compatible con Tableau Server versión 2019.3 y posteriores.</p><p>- Azure compatible con Tableau Server versión 2020.4 y posteriores.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/server_node_roles.htm" class="xref">Gestión de la carga de trabajo mediante roles de nodo</a></td><td>Mediante el uso de roles de nodo puede configurar dónde se procesan ciertos tipos de cargas de trabajo en la instalación de Tableau Server. Las funcionalidades de los roles de nodo le permiten escalar y dedicar los recursos a cargas de trabajo específicas (p. ej., actualizaciones de extracción, suscripciones).</td><td>El Tableau Server debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> válida.</td><td>Disponible en la versión 2019.3 y posteriores.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/security_kms.htm" class="xref">Sistema de administración de claves de Tableau Server</a></td><td>Le proporciona funcionalidad adicional para configurar Tableau Server de modo que use AWS como KMS para el cifrado de extracciones.</td><td>Tableau Server debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> válida.</td><td><p>Disponible en la versión 2019.3 y posteriores.</p><p>- AWS compatible con Tableau Server versión 2019.3 y posteriores.</p><p>- Azure compatible con Tableau Server versión 2021.1 y posteriores.</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage.htm" class="xref">Almacén de archivos externo de Tableau Server</a></td><td>Le permite utilizar el almacenamiento unido a la red (NAS) como Almacén de archivos. Esto elimina la necesidad de ejecutar el Almacén de archivos localmente en Tableau Server.</td><td>Tableau Server debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> válida.</td><td>Disponible en la versión 2020.1 y posteriores.</td></tr><tr><td>Límites de recursos en segundo plano de Tableau</td><td>El administrador de límites de recursos de Tableau Server realiza un seguimiento del uso de recursos en segundo plano en relación con los límites de recursos establecidos para garantizar que los límites de recursos se apliquen correctamente.</td><td>Tableau Server debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> válida.</td><td>Disponible en la versión 2022.1 y posteriores.</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/server_tsig_overview.htm" class="xref">Puerta de enlace independiente de Tableau Server</a></td><td>Puerta de enlace independiente de Tableau Server le permite instalar un proxy inverso administrado por Tableau Server en un equipo independiente. Instale Puerta de enlace independiente en su DMZ para brindar seguridad a la instalación de su servidor y todos sus datos. Puerta de enlace independiente se puede utilizar en una variedad de configuraciones y se puede escalar para satisfacer las demandas de conexión de sus clientes.</td><td>Tableau Server debe tener una licencia de <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> válida.</td><td>Disponible en la versión 2022.1 y posteriores.</td></tr></tbody></table>

## Active la clave de producto de Advanced Management

La licencia de Advanced Management se aplica a una instalación de Tableau Server y se puede utilizar tanto para instalaciones basadas en el usuario o en el núcleo.

Aquí tiene un resumen rápido de cómo puede activar Advanced Management en su instalación de Tableau Server.

Usar la interfaz web de TSM

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850
2. Haga clic en **Licencias**, en la pestaña **Configuración**. Haga clic en **Activar licencia**.
3. Escriba o pegue la clave de producto de Advanced Management y haga clic en **Activar**.
4. En la página **Registro**, escriba la información de registro y haga clic en **Registrarse**.
5. Siga las indicaciones y reinicie Tableau Server una vez que haya finalizado el registro.
    
    **Nota:** Si se trata de una nueva instalación de Tableau Server y aplica la clave de Advanced Management antes de aplicar la clave de producto de Tableau Server, aparecerá un error. Sin embargo, puede continuar la instalación y aplicar la clave de producto de Tableau Server siguiendo los mismos pasos descritos anteriormente.

Usar la interfaz de línea de comandos de TSM

1. Abra un símbolo del sistema como administrador en un nodo del clúster de Tableau Server.
2. Ejecute el siguiente comando con su clave de producto de Advanced Management para activar la licencia:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **Nota:** Si se trata de una nueva instalación de Tableau Server, ejecute el comando dos veces, primero con la clave de producto de Tableau Server y luego con la clave de producto de Advanced Management.
3. Aplique los cambios y reinicie el servidor:
    
    `tsm pending-changes apply`

### ¿Quién puede hacer esto?

Solo los administradores de servidor pueden activar las Advanced Managementclaves de licencia.

## Otros artículos de esta sección