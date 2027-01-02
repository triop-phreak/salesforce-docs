---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8f2bf5d0c17c70054334725fd9a9f11991b5608ec32065311a4e664487f4a8c
title: Mise à niveau de votre instance RDS
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 848f8622d210b5c02c597045469a30c8de65ecbdd7b761e49367796b496b8179
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Mise à niveau de votre instance RDS

Si vous constatez que l’instance RDS actuelle que vous utilisez pour héberger le référentiel Tableau est un goulot d’étranglement de performances, vous pouvez mettre à niveau votre instance RDS à une taille supérieure. Cette rubrique décrit les étapes que vous pouvez suivre pour mettre à niveau votre instance RDS.

1. [Sauvegarder les données Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-ca/db_backup.htm).
2. Arrêter Tableau Server :
    
    `tsm stop`
3. Après avoir vérifié que le serveur s’est arrêté, connectez-vous à la console de gestion AWS et ouvrez la console Amazon RDS à l’adresse suivante
    
    https://console.aws.amazon.com/rds/.
4. Dans le volet de navigation, sélectionnez **Bases de données**, puis choisissez l’instance de base de données que vous souhaitez modifier.
5. Sélectionnez **Modifier**. La page Modifier l’instance de la base de données apparaît.
6. Modifiez votre instance RDS en définissant la classe d’instance de la base de données sur la classe souhaitée.
7. Choisissez **Appliquer immédiatement** pour vous assurer que les modifications sont appliquées immédiatement. Pour plus d’informations, consultez [Modification d’une instance de base de données exécutant le moteur de base de données PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) sur le site de documentation AWS.
8. Surveillez l’état de l’instance RDS dans la console AWS. Le processus peut prendre un certain temps, mais lorsque l’état indique Disponible, vous pouvez démarrer Tableau Server et reprendre les opérations normales :
    
    `tsm start`

## Qui peut le faire?

L’administrateur Tableau Server qui a accès au compte Amazon RDS peut effectuer toutes les étapes nécessaires à la mise à niveau de l’instance Amazon RDS.