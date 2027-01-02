---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86827a6dd6f982d15912785a49416fea03da567b9be1a57d6ad1756aa74a889e
title: Surveiller l’activité des sites
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a95be1cefe385d886fd974b4441083fc0bfc954d3ebe1bafcdd9817c4aee80c7
description: Monitor site activity with administrative views and Admin Insights.
---
[Passer au contenu principal](#main-content)

# Surveiller l’activité des sites

Surveillez l’utilisation et l’activité du site grâce à ces vues administratives et sources de données prédéfinies.

- **Vues administratives :** ensemble des tableaux de bord intégrés auxquels vous pouvez accéder depuis la page État. Elles affichent des informations en temps quasi réel sur ce qui se passe sur votre site. Vous pouvez les utiliser pour voir l’activité du site, mais vous ne pouvez pas les modifier ni vous y abonner.

- **Console Administrateur :** les sources de données et le classeur de démarrage publiés dans le projet Console Administrateur sur votre site. Les données sont mises à jour quotidiennement et peuvent être utilisées pour créer des tableaux de bord d’administration personnalisés pour votre organisation.

Pour vérifier vos données à des fins de sécurité ou d’analytique personnalisée, obtenez les journaux des événements du locataire et du site à l’aide de ces fonctionnalités supplémentaires.

- **API REST de Tableau Cloud Manager :** les méthodes de données de plate-forme obtiennent les journaux des événements de locataire et de site. Les utilisateurs disposant d’un rôle d’administrateur Cloud peuvent accéder à ces événements à l’aide d’un client capable d’effectuer des appels d’API. Pour plus d’informations, consultez [Données de plate-forme](https://help.tableau.com/current/api/cloud-manager/fr-fr/docs/platform_data.html) dans la référence de l’API REST TCM.
- **Journal d’activité :** le journal d’activité envoie les journaux d’événements du site à un compartiment Amazon Simple Storage Service (S3) pour analyse. Pour utiliser le fichier journal d’activité, vous devez disposer d’un compte Amazon Web Services (AWS), d’un compartiment Amazon S3 pour recevoir des données et d’une clé AWS Key Management Service (KMS). Pour plus d’informations, consultez [Journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm).

## Autres articles de cette section