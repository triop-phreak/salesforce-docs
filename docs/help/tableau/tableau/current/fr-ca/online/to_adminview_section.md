---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e65e076dd2264c0f83b5bced9bb4846c50cb7860734e6331c24f0ecb124d0a35
title: Surveiller l’activité du site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3899ee57c8b81ae9ff060096cfa6d1a89638a26a834417f32dec4ebb74f1f8ae
description: Monitor site activity with administrative views and Admin Insights.
---
[Passer au contenu principal](#main-content)

# Surveiller l’activité du site

Surveillez l’utilisation et l’activité du site grâce à ces vues administratives et sources de données prédéfinies.

- **Vues administratives :** l’ensemble des tableaux de bord intégrés auxquels vous pouvez accéder depuis la page État. Les vues administratives affichent des informations en temps quasi réel sur ce qui se passe sur votre site. Vous pouvez les utiliser pour voir l’activité du site, mais vous ne pouvez pas les modifier ni vous y abonner.

- **Admin Insights**  les sources de données et le classeur de démarrage publiés dans le projet Admin Insights sur votre site. Les données sont mises à jour quotidiennement et peuvent être utilisées pour créer des tableaux de bord d’administration personnalisés pour votre organisation.

Pour auditer vos données à des fins de sécurité ou d’analytique personnalisée, obtenez les journaux d’événements du locataire et du site en utilisant ces fonctionnalités supplémentaires.

- **API REST de Tableau Cloud Manager (TCM) :** les méthodes de données de la plateforme reçoivent les journaux d’événements du locataire et du site. Les utilisateurs avec un rôle d’administrateur de nuage peuvent accéder à ces événements via tout client capable d’effectuer des appels d’API. Pour plus d’informations, consultez [Données de la plateforme](https://help.tableau.com/current/api/cloud-manager/fr-ca/docs/platform_data.html) dans la documentation de référence de l’API REST de TCM.
- **Journal d’activité :** le journal d’activité envoie les journaux d’événements du site à un compartiment Amazon Simple Storage Service (S3) en vue de l’analyse. Pour utiliser le journal d’activité, vous devez disposer d’un compte Amazon Web Services (AWS), d’un compartiment Amazon S3 pour recevoir des données et d’une clé AWS Key Management Service (KMS). Pour plus d’informations, consultez [Journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm).

## Autres articles de cette section