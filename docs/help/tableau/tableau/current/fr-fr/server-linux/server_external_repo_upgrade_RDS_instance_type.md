---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3d3f78588fe0c01817c71dc04c1e1658e0dc373367366210c44df298534e806
title: Mise à niveau de votre instance RDS
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d89d8521ef9339d88a380556f78f3f37ce0c2a7013dd9f4f5effec2bf29e4ba2
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Mise à niveau de votre instance RDS

Si vous constatez que l’instance RDS actuelle que vous utilisez pour héberger le référentiel Tableau est un goulot d’étranglement de performances, vous pouvez mettre à niveau votre instance RDS à une taille supérieure. Cette rubrique décrit les étapes que vous pouvez suivre pour mettre à niveau votre instance RDS.

1. [Sauvegarder les données Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/db_backup.htm).
2. Arrêtez Tableau Server :
    
    `tsm stop`
3. Après avoir vérifié que le serveur s’est arrêté, connectez-vous à la console de gestion AWS et ouvrez la console Amazon RDS à l’adresse suivante
    
    https://console.aws.amazon.com/rds/.
4. Dans le volet de navigation, sélectionnez **Bases de données**, puis choisissez l’instance de base de données que vous souhaitez modifier.
5. Sélectionnez **Modifier**. La page Modifier l’instance de la base de données apparaît.
6. Modifiez votre instance RDS en définissant la classe d’instance de la base de données sur la classe souhaitée.
7. Choisissez **Appliquer immédiatement** pour vous assurer que les modifications sont appliquées immédiatement. Pour plus d’informations, voir [Modification d’une instance de base de données exécutant le moteur de base de données PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) sur le site de documentation AWS.
8. Surveillez l’état de l’instance RDS dans la console AWS. Le processus peut prendre un certain temps, mais lorsque l’état indique Disponible, vous pouvez démarrer Tableau Server et reprendre les opérations normales :
    
    `tsm start`

## Qui peut le faire ?

L’administrateur Tableau Server qui a accès au compte Amazon RDS peut effectuer toutes les étapes nécessaires à la mise à niveau de l’instance Amazon RDS.