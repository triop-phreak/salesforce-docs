---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e776b0e37ce863d27103feadbb8aa55c48a0b3896a6d7a032693ea9e4af4bfc2
title: Automatiser les tâches de gestion de licence
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/fr-ca/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ae99ac075672f845a85961162e4e48cf9d364a16a8dc06dde846bee2538262f
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches de gestion de licence

Plusieurs options de ligne de commande vous permettent d’effectuer des tâches courantes de gestion de licence pour Tableau Server à l’aide de scripts automatisés.

Si vous souhaitez effectuer ces tâches de licence pour Tableau Desktop à l’aide de scripts automatisés, consultez [Déployer Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm).

## Options d’outil de ligne de commande ou automatisation améliorée des scripts

Vous pouvez recourir à un utilitaire appelé `tabinstallck.exe` pour créer un script d’activation, d’actualisation et de désactivation des clés produit serveur. `tabinstallck.exe` est installé sur le répertoire \\bin de Tableau Server sur le nœud initial. Par défaut, il s’agit du fichier suivant :

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

Vous pouvez également utiliser `tsm licenses` pour effectuer des tâches de licence telles que l’activation ou la désactivation d’une clé produit Tableau Server en ligne ou hors ligne, et l’obtention de fichiers associés pour l’activation ou la désactivation hors ligne. Tableau Server doit toutefois être déjà déployé et configuré. Vous pouvez automatiser ces tâches de licence en utilisant l’[API Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/fr-ca/index.htm). `tabinstallck.exe` permet en outre de créer un script pour l’étape de mise sous licence d’une nouvelle installation Tableau Server qui n’est pas complètement configurée.

Pour utiliser `tabinstallck.exe`, vous devez exécuter les commandes ou le script en tant qu’administrateur sur le nœud Tableau Server principal.

**Remarque :** `tabinstallck.exe` ne prend pas en charge l’activation et la désactivation hors ligne. Pour en savoir plus, consultez [Activer Tableau Server hors ligne](https://help.tableau.com/current/server/fr-ca/activate_off.htm).

## Opérations de clé produit avec les serveurs proxy de transfert

Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet via un proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de tenter d’activer, d’actualiser ou de désactiver les clés produit.

## Activer

Activez une licence Tableau Server à l’aide de l’option `-activate` :

start/wait tabinstallck.exe -activate <product\_key>

## Actualisation

Actualisez une licence Tableau Server à l’aide de l’option `-refresh` :

start/wait tabinstallck.exe -refresh <product\_key>

## Désactivation

Désactivez une licence Tableau Server à l’aide de l’option `-return` :

start/wait tabinstallck.exe -return <product\_key>

## Exemple

Voici comment peut se présenter un exemple de script d’activation de Tableau Server :

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## Traitement des erreurs

Lorsque vous utilisez `tabinstallck.exe` pour automatiser des tâches de licence Tableau Server, l’information d’état est retournée en tant que code de sortie dans la variable d’environnement ERRORLEVEL. Si l’activation a réussi, le code de fermeture de l’application est `0` (zéro). Le tableau ci-dessous dresse la liste des codes de fermeture du processus d’activation et indique leur signification. Vous pouvez également trouver des informations d’erreur dans le fichier journal `tabinstallck.log`. Ce fichier journal se trouve par défaut dans le dossier Tableau Server \\logs :

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

Le dossier ProgramData est masqué par défaut.

Cet exemple de script montre comment activer Tableau Server et rechercher des erreurs spécifiques, par exemple une clé produit non valide (536871018) et des problèmes de licence généraux (536871012).

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Code de fermeture</th><th>Message</th><th>Valeur</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>Une erreur inconnue s’est produite lors de l’opération d’octroi de licences.</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>Impossible de démarrer le produit suite à une erreur de licence interne.</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>Impossible de démarrer le produit suite à une erreur de licence interne.</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Une erreur s’est produite lors de la connexion au serveur de licence Tableau.</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>Une erreur s’est produite lors de l’activation de l’ASR.</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>L’activation a échoué; recommencez.</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>Clé produit non valide.</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>Impossible de terminer l’activation hors ligne.</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>Le serveur de licence a retourné une erreur. Consultez le fichier journal de Tableau pour plus d’informations.</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>La désactivation de la licence a échoué; vous avez atteint la limite de désactivation pour cette licence.</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>L’activation de la licence a échoué&nbsp;parce que vous avez atteint la limite d’activations pour cette licence.</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>Une erreur inconnue s’est produite lors de l’opération de désactivation de la licence. Vérifiez votre clé produit ou contactez le support.</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>Aucune licence n’a été trouvée.</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>Seules des clés de produit expirées ont été trouvées.</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>Votre version d’évaluation pour cette version a expiré.</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>La clé produit a expiré.</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>Le contrat de maintenance a expiré.</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>Vos clés de produits n’ont pas pu être synchronisées.</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>Une erreur s’est produite pendant l’enregistrement du produit.</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>Une erreur inconnue s’est produite lors des opérations d’octroi de licences.</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>Une erreur inconnue s’est produite lors des opérations d’octroi de licences.</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>Le service de licence FLEXnet n’est pas présent sur le système.</td></tr></tbody></table>