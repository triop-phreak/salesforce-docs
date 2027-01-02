---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13ae739a588738b26a322d5bd536a9f6a644523bb3ce7c1e264048dc3b05728c
title: Actualizar su Instancia RDS
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbfa2375de6177bd5ac173aabe51588e708fa4beb7217d0ee1802fb661a48237
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Actualizar su Instancia RDS

Si encuentra que la instancia RDS actual que está usando para alojar el repositorio de Tableau supone una bajada en el rendimiento, puede actualizar su instancia RDS a un tamaño mayor. Este tema describe los pasos que puede utilizar para actualizar su instancia de RDS.

1. [Hacer una copia de seguridad de los datos de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/db_backup.htm).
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