---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 217b962ae2ae01b5251a6e872a16ed14b5ce680d88e1bd24726a26a4349ff4ae
title: Actualizar su Instancia RDS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddb29b72897ee559f98879e94b1cd56832d3e2d5b85c1bcc30f4557f54af412d
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Actualizar su Instancia RDS

Si encuentra que la instancia RDS actual que está usando para alojar el repositorio de Tableau supone una bajada en el rendimiento, puede actualizar su instancia RDS a un tamaño mayor. Este tema describe los pasos que puede utilizar para actualizar su instancia de RDS.

1. [Hacer una copia de seguridad de los datos de Tableau Server](https://help.tableau.com/current/server-linux/es-es/db_backup.htm).
2. Detenga Tableau Server:
    
    `tsm stop`
3. Después de confirmar que el servidor se ha apagado, inicie sesión en la consola de administración de AWS y abra la consola de Amazon RDS en
    
    https://console.aws.amazon.com/rds/.
4. En el panel de navegación, seleccione **Bases de datos** y, a continuación, elija la instancia de la base de datos que desee modificar.
5. Seleccione **Modificar**. Aparece la página Modificar instancia de base de datos.
6. Modifique su instancia de RDS configurando la clase de instancia de base de datos a la que desee.
7. Seleccione **Aplicar inmediatamente** para asegurarse de que los cambios se aplican inmediatamente. Para obtener información más detallada, consulte [Modificación de una instancia de base de datos ejecutando el motor de base de datos PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) en la documentación de AWS.
8. Supervisar el estado de la instancia de RDS en la consola AWS. Puede tardar un poco, pero cuando el estado se muestra como Disponible, puede iniciar Tableau Server y reanudar las operaciones normales:
    
    `tsm start`

## ¿Quién puede hacer esto?

El administrador de Tableau Server que tiene acceso a la cuenta de Amazon RDS puede realizar todos los pasos necesarios para actualizar la instancia de Amazon RDS.