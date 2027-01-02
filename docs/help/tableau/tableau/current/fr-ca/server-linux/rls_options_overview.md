---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bac05d4ae93df8739a70be58d847193e5896c12c0ad9ccb11f6fafa1bf8062f
title: Présentation des options de sécurité au niveau des lignes dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 445626c638f056e3e67534d0734062d2a43e83d6a5906c25fe36e7ff6c0607b3
description: Overview and comparison of row-level security options in Tableau.
---
[Passer au contenu principal](#main-content)

# Présentation des options de sécurité au niveau des lignes dans Tableau

Il arrive que vous souhaitiez filtrer les données en fonction de l’utilisateur qui les demande. Par exemple :

- Vous voulez que les commerciaux régionaux voient les chiffres de vente uniquement pour leur région.
- Vous souhaitez que les directeurs commerciaux ne voient les statistiques que pour les commerciaux sous leur responsabilité.
- Vous voulez que les étudiants voient des visualisations basées uniquement sur leurs propres résultats de test.

L’approche qui permet de filtrer les données de cette manière est appelée sécurité au niveau des lignes (RLS). Il existe plusieurs méthodes pour assurer la sécurité au niveau des lignes à la fois à l’intérieur et à l’extérieur de Tableau, dont chacune présente ses propres avantages et inconvénients.

## Créer un filtre utilisateur et associer les utilisateurs à des valeurs manuellement

Le moyen le plus simple d’obtenir une sécurité au niveau des lignes dans Tableau consiste à utiliser un filtre utilisateur dans lequel vous mappez manuellement les utilisateurs à des valeurs. Par exemple, vous pouvez mapper manuellement un utilisateur nommé « Alice » à la valeur « Est » afin qu’elle ne voie que les lignes de la source de données où la colonne « Zone géographique » est « Est ».

Cette méthode est pratique mais nécessite beaucoup de maintenance, et il faut porter une attention spéciale à la sécurité. Elle doit être effectuée au niveau de chaque classeur, et vous devez mettre à jour le filtre et republier la source de données lorsque votre base d’utilisateurs change. Lorsque vous publiez une ressource avec ce type de filtre utilisateur, vous devez définir des autorisations afin que les utilisateurs ne puissent pas l’enregistrer ou la télécharger ni supprimer le filtre, obtenant ainsi accès à toutes les données.

Pour plus d’informations, consultez [Créer un filtre utilisateur et associer les utilisateurs à des valeurs manuellement](https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters_create.htm#create-user-filter) dans l’aide de Tableau Desktop et de la création Web.

## Créer un filtre utilisateur dynamique en utilisant un champ de sécurité dans les données

Cette méthode vous permet de créer un champ calculé qui automatise le processus d’association des utilisateurs à des valeurs de données. Cette méthode exige que les données sous-jacentes incluent les informations de sécurité que vous souhaitez utiliser pour le filtrage. Par exemple, à l’aide d’un champ calculé, de la fonction USERNAME() et d’une colonne « Manager » dans la source de données, vous pouvez déterminer si l’utilisateur demandant la vue est un manager et ajuster les données de la vue en conséquence.

Le filtrage étant défini au niveau des données et automatisé par le champ calculé, cette méthode est moins sujette à erreur que d’associer les utilisateurs à des valeurs de données manuellement. Lorsque vous publiez une ressource avec ce type de filtre utilisateur, vous devez définir des autorisations afin que les utilisateurs ne puissent pas l’enregistrer ou la télécharger ni supprimer le filtre, obtenant ainsi accès à toutes les données.

Pour plus d’informations, consultez [Créer un filtre dynamique en utilisant un champ de sécurité dans les données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters_create.htm#dynamic) dans l’aide de Tableau Desktop et de la création Web.

## Utiliser une stratégie de données

Depuis Tableau 2021.4, lorsque Gestion des données est activé dans Tableau Server ou Tableau Cloud, les utilisateurs disposant d’une licence Creator peuvent mettre en œuvre une sécurité au niveau des lignes à l’aide de stratégies de données sur les connexions virtuelles. Étant donné que les connexions virtuelles sont centralisées et réutilisables, vous pouvez gérer la sécurité au niveau des lignes pour chaque connexion en un seul endroit, en toute sécurité, sur tout le contenu qui utilise cette connexion.

Contrairement aux solutions susmentionnées de sécurité au niveau des lignes dans Tableau, cette méthode ne comporte pas le même risque d’exposer des renseignements si un auteur néglige de sécuriser correctement les autorisations sur le classeur ou la source de données, car la stratégie est appliquée sur le serveur pour chaque requête.

La sécurité au niveau des lignes à l’aide des stratégie de données sur les connexions virtuelles a été développée pour remédier aux lacunes des autres solutions de sécurité au niveau des lignes. Nous recommandons cette solution dans la plupart des situations où elle est envisageable.

Pour plus d’informations sur la sécurité au niveau des lignes à l’aide des stratégies de données sur les connexions virtuelles, consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_overview.htm).

## Utiliser la sécurité RLS existante dans la base de données

De nombreuses sources de données incluent des mécanismes intégrés pour la sécurité au niveau des lignes (RLS). Si votre entreprise a déjà déployé des efforts pour mettre en place un système de sécurité au niveau des lignes dans une source de données, vous pourrez peut-être tirer parti de votre système RLS existant.

Il n’est pas nécessairement plus facile ou préférable de mettre en œuvre un modèle RLS intégré plutôt que de le construire spécifiquement pour Tableau. Ces techniques sont généralement mises à profit lorsqu’une entreprise a déjà investi dans ces technologies et qu’elle veut tirer parti de l’investissement, ou lorsqu’elle a besoin d’appliquer les mêmes stratégies de sécurité aux autres clients de base de données en plus de Tableau.

Le principal avantage de l’utilisation de RLS intégré est que les administrateurs peuvent mettre en place et contrôler leur stratégie de sécurité des données en un seul emplacement : leurs bases de données.

Pour plus d’informations, consultez [Sécurité au niveau des lignes dans la base de données](https://help.tableau.com/current/server-linux/fr-ca/rls_datasource.htm).

## Comparaison des options de sécurité au niveau des lignes

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Option RLS</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utile lorsque</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Avantages</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Inconvénients</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtre utilisateur manuel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Vous effectuez un test de faisabilité ou vous testez la fonction de filtrage des utilisateurs</li><li>Vous créez un classeur statique à utiliser avec un groupe d’utilisateurs inchangé</li><li>Vous comprenez le risque qu’une définition incorrecte des autorisations représente pour la sécurité des données</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Simple à petite échelle</li><li>Mappage facile à comprendre</li><li>Adapté aux tests</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Maintenance élevée</li><li>Besoin de mettre à jour le filtre et de le republier au fur et à mesure que la base d’utilisateurs change</li><li>Les autorisations doivent être sécurisées pour empêcher les utilisateurs de voir des données non filtrées</li><li>Doit être répliqué dans chaque classeur</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtre utilisateur dynamique</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Vous ne possédez pas de licence <span class="mc-variable Variables.DM_sku variable">Gestion des données</span></li><li>Les données contiennent des renseignements que vous pouvez utiliser pour les filtrer</li><li>Vous comprenez le risque qu’une définition incorrecte des autorisations représente pour la sécurité des données</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relativement facile à mettre en place</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Les autorisations doivent être sécurisées pour empêcher les utilisateurs de voir des données non filtrées</li><li>Doit être répliqué dans chaque classeur ou source de données</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stratégie de données</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Vous possédez une licence <span class="mc-variable Variables.DM_sku variable">Gestion des données</span></li><li>Les données contiennent des renseignements que vous pouvez utiliser pour les filtrer</li><li>La facilité de sécurité des données est une préoccupation importante</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Centralisé</li><li>Sûr</li><li>Faible entretien</li><li>Les responsabilités en matière de sécurité et d’analytique peuvent être séparées</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Licence <span class="mc-variable Variables.DM_sku variable">Gestion des données</span> requise</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">RLS dans la base de données</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Votre base de données a une sécurité RLS existante intégrée dans la base de données</li><li>Vous n’utilisez pas d’extraits</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Peut-être déjà intégré à la base de données de votre entreprise</li><li>Les stratégies peuvent être appliquées à des clients de base de données autres que Tableau</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Doit utiliser des requêtes en direct</li><li>Peut avoir des limites ou des exigences. Votre équipe informatique peut les identifier</li></ul></td></tr></tbody></table>

## Quelle option de sécurité au niveau des lignes dois-je utiliser?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Votre entreprise a-t-elle une solution RLS préférée dans la base de données qui fonctionne pour ce projet?</td><td style="text-align: center;">→ Oui →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/rls_datasource.htm" class="xref">Sécurité au niveau des lignes dans la base de données</a></td></tr><tr><td><p style="text-align: center;">↓ Non ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>Possédez-vous une licence <span class="mc-variable Variables.DM_sku variable">Gestion des données</span>?</p></td><td style="text-align: center;">→ Oui →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_overview.htm" class="xref">À propos des connexions virtuelles et des stratégies de données</a></td></tr><tr><td><p style="text-align: center;">↓ Non ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">S’agit-il d’un test de faisabilité, d’un test de filtre utilisateur de base ou d’un classeur statique avec des utilisateurs inchangés?</td><td style="text-align: center;">→ Oui →</td><td style="background-color: #f5f5f5;">Consultez <a href="https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters_create.htm#create-user-filter" target="_blank">Utiliser un filtre utilisateur manuel</a></td></tr><tr><td><p style="text-align: center;">↓ Non ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Consultez <a href="https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters_create.htm#dynamic" target="_blank">Utiliser un filtre utilisateur dynamique</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>