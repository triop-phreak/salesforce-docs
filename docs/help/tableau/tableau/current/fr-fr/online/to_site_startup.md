---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc31ed8fc23a7bc52a24f47ff574ce90d4077a091ce144474c13eab780bb7d9f
title: Rôle et tâches de l’administrateur de site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_site_startup.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_site_startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5934382bede68c6e9b41fbfbc4bcde477f54e8895c8fffc405129e636dada79
description: Understand the site administrator role and tasks on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Rôle et tâches de l’administrateur de site

Cette rubrique décrit le rôle habituel de l’administrateur de site Tableau Cloud et explique comment il diffère du rôle de gestionnaire de données associé. Elle répertorie ensuite les principales tâches que l’administrateur de site effectue pour configurer votre site Tableau Cloud. Les autres rubriques de cette partie apportent plus d’informations sur chacune des étapes.

## Notre définition du rôle d’administrateur de site

Nous définissons l’administrateur de site comme la personne qui est responsable de la création et de la maintenance du cadre de travail qui permet aux utilisateurs de Tableau Desktop dans votre entreprise de publier, de partager, de gérer et de se connecter aux sources de données et aux classeurs. Par exemple, un gestionnaire de site s’occupe des utilisateurs du site et de leurs autorisations et non pas du contenu qui est directement publié sur le site.

L’administrateur de site Tableau Cloud fait habituellement partie de l’équipe IT de votre entreprise. Si votre entreprise ne dispose pas d’une équipe IT proprement dite, l’administrateur de site pourrait demander à un utilisateur qui maîtrise Tableau Desktop d’assumer ce rôle (d’_administrateur par accident_ en quelque sorte).

### Les tâches qui ne relèvent habituellement pas de l’administrateur de site

Dans la présente documentation, nous faisons une distinction entre les rôles de l’administrateur de site et du gestionnaire de données, le deuxième étant le rôle chargé de créer et de publier des sources de données sur Tableau Cloud. Même si c’est le cas, une seule et même personne peut assumer les deux rôles au sein de l’entreprise. En pratique, vous répartissez les responsabilités selon les besoins de votre environnement. Pour en savoir plus sur le rôle et l’univers du gestionnaire de données, consultez [Publier des sources de données et des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#publish_overview.htm).

## Étapes de configuration de votre site

Le tableau ci-dessous décrit un enchaînement d’étapes à suivre pour configurer un site. Libre à vous de les appliquer dans l’ordre le plus adapté à votre situation. En bas de cette rubrique figure une liste des liens vers d’avantage de ressources pour chaque étape.

Avant de configurer le site, nous vous conseillons de vous familiariser avec les différentes options d’authentification sur le site, les rôles sur le site, les projets et les autorisations. Créez et documentez un plan pour vos projets, vos groupes et votre stratégie globale d’accès. La configuration d’un projet test pour découvrir et étudier les multiples paramètres est un bon moyen de prendre en main ces différents aspects. Vous pouvez modifier de nombreux paramètres de site une fois que vos utilisateurs s’y connectent. Toutefois, partez du principe qu’il vaut mieux réduire au minimum ces changements post-production.

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col></colgroup><thead><tr><td><strong>Charger un logo</strong></td><td><p>Cette première étape simple d’intégration de votre marque à votre site vous permettra de vous familiariser avec l’environnement. Connectez-vous, accédez à la page <span class="uicontrol">Paramètres</span> et chargez votre logo à l’emplacement indiqué.</p></td></tr></thead><tbody><tr><td><strong>Configurer l’accès au site</strong></td><td><p>Si votre entreprise a recours à l’authentification unique, vous pouvez configurer votre site de sorte à utiliser l’authentification Google ou SAML. Sinon, vous pouvez appliquer l’authentification de Tableau ID pour que chaque utilisateur se connecte à l’aide d’une adresse de messagerie et d’un mot de passe unique pour <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.</p><p>En plus du type d’authentification, vous pouvez indiquer si les utilisateurs sont autorisés à se connecter directement depuis des <em>clients</em> Tableau après leur toute première connexion. C’est le cas par défaut.</p></td></tr><tr><td><strong>Créer des projets</strong></td><td><p>Les projets permettent de gérer l’accès des utilisateurs (leurs autorisations) aux sources de données et aux classeurs publiés sur votre site. Vous pouvez définir des groupes et des autorisations par défaut pour l’ensemble du contenu dans le projet <span class="uicontrol">Par défaut</span>, verrouiller le projet puis l’utiliser comme modèle pour des projets futurs.</p><p>Les projets peuvent également servir d’environnement pré-production.</p></td></tr><tr><td><strong>Configurer la structure des autorisations</strong></td><td><p>Dans Tableau, des autorisations sont associées à des rôles sur le site pour structurer l’accès des utilisateurs au site et à son contenu.</p></td></tr><tr><td><strong>Ajouter des utilisateurs</strong></td><td><p>Chaque utilisateur qui accède à <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> doit se connecter. Déterminez les utilisateurs qui pourront de connecter au site. Si vous avez activé l’authentification Google ou SAML, identifiez les utilisateurs qui se connecteront à l’aide de leurs informations d’identification SSO et ceux qui le feront avec leurs informations d’identification TableauID.</p><p>Ajoutez ou importez plusieurs utilisateurs simultanément en fonction de leur type d’authentification.</p></td></tr><tr><td><strong>Transférer les données à <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span></strong></td><td><p>Nous vous conseillons de désigner un utilisateur <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> qui sera chargé de publier des sources de données approuvées (c’est-à-dire qu’il assumera le rôle de gestionnaire de données mentionné plus tôt). Ces sources de données seront mises en commun et partagées entre les autres utilisateurs de Tableau qui s’y connecteront.</p><p>En tant qu’administrateur de site, vous pouvez gérer les autorisations sur les sources données depuis un seul endroit. Les autres attributs que vous-même ou le gestionnaire de données pouvez gérer de manière centralisée sont les informations de connexion (informations d’identification, jetons d’accès) et les calendriers d’actualisation pour les sources de données cloud. Pour plus d’informations, consultez la rubrique <a href="https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm" class="xref">Mettre les données à jour</a>.</p></td></tr><tr><td><strong>Analyser l’utilisation et les performances du site</strong></td><td>Vous pouvez suivre l’utilisation des sources de données et des classeurs publiés, l’état des tâches d’actualisation d’extraits, l’activité des utilisateurs, etc.</td></tr></tbody></table>

## Autres articles de cette section