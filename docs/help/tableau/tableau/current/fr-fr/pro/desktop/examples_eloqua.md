---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad54de9e541120f81fcee74c6b1b6842e2ea113a8939601ca00f1f3601e3272f
title: Oracle Eloqua
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eee4b724f1b8896c7266c3f117922c6b8cc61f46ad2b575e3a628bdeed935ed
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Oracle Eloqua

Cette rubrique décrit comment connecter Tableau à Oracle Eloqua et configurer la source de données.

**Remarque :** ce connecteur remplace le connecteur obsolète Eloqua documenté ci-dessous dans [Eloqua (obsolète)](#Eloqua_\(deprecated\))

## Avant de commencer

Avant de démarrer, rassemblez les informations de connexion suivantes :

- Vous devez être un membre des groupes de sécurité Eloqua suivants :
    
    - Utilisateurs avancés - Marketing
    - Utilisateurs API
- Nom de l’entreprise
- Nom d’utilisateur
- Mot de passe

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-fr/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Oracle Eloqua. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    1. Renseignez les paramètres Utilisateur, Mot de passe et Entreprise .
    2. Sélectionnez **Schéma**.
    3. Sélectionnez Connexion.
        
        **Remarque** : si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou Eloqua.
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante **Base de données**, sélectionnez une base de données.
    3. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
    4. Faites glisser la table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

Eloqua (obsolète)

> [!WARNING]
> 
> **Avertissement** : le connecteur Oracle Eloqua est obsolète depuis la version 2023.1. Vous pouvez utiliser le connecteur jusqu’à ce qu’il soit retiré. Une fois supprimé, le connecteur est retiré de l’interface utilisateur de Tableau et les sources de données utilisant le connecteur ne fonctionnent plus comme prévu. Le connecteur obsolète sera supprimé 1 à 2 versions après la mise à disposition du connecteur de remplacement.

**Important :** cette rubrique décrit un connecteur obsolète qui sera supprimé dans une prochaine version. La suppression de ce connecteur obsolète entraîne également la suppression de la présente documentation.

## Avant de commencer

Avant de commencer, collectez et vérifiez les informations permettant de vous connecter :

- Vous devez être un membre des groupes de sécurité Eloqua suivants :
    
    - Utilisateurs avancés - Marketing
    - Utilisateurs API
- Nom de l’entreprise
- Nom d’utilisateur
- Mot de passe

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous Connexion, sélectionnez Oracle Eloqua. Pour obtenir la liste complète des connexions de données, sélectionnez Plus sous Vers un serveur. Effectuez ensuite l’action suivante :
    1. Entrez le nom de l’entreprise, votre nom d’utilisateur et votre mot de passe, puis sélectionnez Connexion.
    2. Sélectionnez Type de filtre : Plage de dates relatives ou Plage de dates fixes, puis sélectionnez ou spécifiez la plage.
    3. Sélectionnez Connexion.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou Eloqua.
        
        Une fois que vos identifiants ont été vérifiés, le connecteur Eloqua vous invite à vous authentifier uniquement quand cela est nécessaire. L’option Déconnexion lance à nouveau le processus d’authentification.
        
        ![Une fenêtre avec des options de connexion à Oracle Eloqua.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/example_eloqua_2.png)
2. Dans le volet Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Sous Table, sélectionnez une table et faites-la glisser sur le haut de l’espace de travail.
    3. Sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Après que vous avez sélectionné l’onglet de la feuille, Tableau importe les données en créant un extrait. Notez que Tableau Desktop prend uniquement en charge des extraits pour Eloqua. Pour mettre à jour les données, actualisez l’extrait. Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm).
        
        La création d’extraits peut prendre un certain temps, selon le volume de données concerné.

## Utiliser des accélérateurs

Vous pouvez utiliser un accélérateur pour créer rapidement des modèles de tableaux de bord informatifs conçus spécifiquement pour les métriques clés de l’entreprise sur Tableau Desktop et Tableau Cloud. Pour plus d’informations, consultez [Utiliser des accélérateurs pour visualiser rapidement les données](https://help.tableau.com/current/pro/desktop/fr-fr/accelerators.htm).

Impact sur les performances en cas de sélection de plage de dates

Il est tentant de collecter autant de données que possible lorsque vous effectuez une analyse, par contre récupérer des enregistrements depuis Eloqua peut prendre un certain temps. Tableau ne sait pas quelle quantité de données est incluse dans une plage de données particulière jusqu’à ce qu’il récupère les données. Pour cette raison, il est conseillé de limiter votre plage de dates en premier lieu, puis de la développer après avoir évalué les performances. Vous pouvez modifier la plage de dates sur la page Source de données. Sous Connexions, sélectionnez la flèche déroulante pour la connexion et sélectionnez Modifier la connexion.

Pour vous donner un ordre d’idée du temps nécessaire à la récupération de données depuis Eloqua, les tests ont été exécutés à l’aide d’une connexion haut débit. Ce tableau vous montre combien de temps il a fallu, dans l’environnement de test, pour récupérer un nombre spécifique d’enregistrements. Le connecteur permet de récupérer 1000 enregistrements par demande.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nombre d’enregistrements</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Temps nécessaire à la récupération</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50&nbsp;662 enregistrements</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 minutes 17 secondes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95&nbsp;214 lignes</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 minutes 14 secondes</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194&nbsp;679 lignes</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 minutes 55 secondes</p></td></tr></tbody></table>

Limites d’Eloqua

### Limites de champ

Vous pouvez personnaliser certaines tables Eloqua de manière à ce qu’elles contiennent 250 champs. Tableau récupère actuellement les 250 premiers champs et ignore le reste. Lorsque vous sélectionnez une table Événements, Objets personnalisés, Contrats ou Comptes, Tableau affiche un avertissement s’il y a plus de champs que Tableau ne peut en récupérer.

### Limites quotidiennes des demandes envoyées aux tables

Chaque table demandée par Tableau est comptabilisée dans une limite de demandes quotidiennes d’Eloqua qui est de 2000. Lorsque la limite est dépassée, les opérations Eloqua peuvent choisir de désactiver Tableau, dans quel cas elles contacteront les propriétaires du compte. Vous pouvez surveiller votre utilisation quotidienne dans Eloqua à l’aide du Centre d’opérations marketing d’Eloqua.

### Actualisation incrémentielle

Pour toutes les étiquettes d’activité (à l’exception de « Activités - Tout »), vous pouvez désormais implémenter des actualisations incrémentielles. Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_refresh.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-fr/design_and_analyze.htm) – Lancez votre analyse de données.