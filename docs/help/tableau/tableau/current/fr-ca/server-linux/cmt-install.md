---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02b0f4edd034030fa022da7eba9f9f416055fbf5726dcbd425a4c13677b36da0
title: Installer Tableau Content Migration Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ed4928175364d1732e9d23f3d81365cdeba1c1c54843b8c332ff0824d43356f
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Installer Tableau Content Migration Tool

L’installation de Tableau Content Migration Tool est simple et rapide.

## Exigences d’installation

L’outil Content Migration Tool est exécuté à partir d’un ordinateur Windows et peut se connecter aux sites Tableau Cloud et Tableau Server 19.3 et versions ultérieures avec une licence Advanced Management valide. Pour plus d’informations sur les versions compatibles, consultez [Prise en main de Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/fr-ca/cmt-getting-started.htm).

L’ordinateur sur lequel vous installez Content Migration Tool doit répondre aux exigences ci-dessous :

- Microsoft Windows 10 ou plus récent (x64)
- Intel Core i3 ou AMD Ryzen 3 (double cœur)
- 4 Go de mémoire ou plus
- Peut se connecter aux sites source et cible. Les deux sites doivent disposer d’une licence [Advanced Management](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm) valide pour migrer le contenu.
- Disque dur de 2 Go ou plus. Le lecteur sur lequel réside le dossier `\temp` doit disposer de suffisamment d’espace disque pour contenir une copie de tout le contenu en cours de migration en une seule migration. Tout le contenu est stocké localement sur le disque et supprimé une fois la migration terminée.
- Disposer de suffisamment d’espace disque libre pour contenir l’application et ses fichiers journaux.

De plus, confirmez que l’API REST est activée sur Tableau Server (paramètre par défaut). Utilisez la commande `tsm configuration get -k api.server.enabled` pour confirmer. Une valeur de retour de `true` signifie que l’API REST est activée. Pour activer l’API REST, utilisez la commande `tsm configuration set`. Pour plus d’information, consultez [api.server.enabled](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration-set_tsm.htm#rest_api_enabled).

## Installer Content Migration Tool

Pour installer le Content Migration Tool :

1. Téléchargez le programme d’installation de Content Migration Tool (`Tabcmt-64bit-<version>.exe`) pour votre version de Tableau Server depuis la page de téléchargements [Tableau Advanced Management](https://www.tableau.com/fr-ca/support/releases/server-management).
2. Exécutez le programme d’installation de Content Migration Tool.
    
    **Remarque :** L’exécution du programme d’installation de Content Migration Tool écrase la version précédente.
3. Après avoir lu le CLUF, sélectionnez I agree to the license terms and conditions et cliquez sur Install.
4. Si la boîte de dialogue Contrôle du compte utilisateur s’ouvre, cliquez sur Yes pour autoriser le programme d’installation à apporter des modifications.

## Mettre à niveau Content Migration Tool

La mise à niveau vers la dernière version de Content Migration Tool vous garantit que vous pouvez profiter des dernières fonctionnalités et corrections incluses dans chaque nouvelle version.

**Important :**

- L’exécution du programme d’installation de Content Migration Tool écrase la version précédente.
- Content Migration Tool ne prend pas en charge l’installation côte-à-côte des versions précédentes.

Pour mettre à niveau Content Migration Tool :

1. Connectez-vous à l’ordinateur où Content Migration Tool est installé. Si des instances de Content Migration Tool sont ouvertes, enregistrez votre plan de migration et quittez l’application.
2. Suivez les étapes indiquées dans [Installer Content Migration Tool](#install-cmt) pour télécharger le dernier programme d’installation et terminer la mise à niveau.

## Installer Content Migration Tool depuis la ligne de commande

Vous pouvez installer Content Migration Tool depuis la ligne de commande si vous êtes un administrateur local sur l’ordinateur.

### Installer des commutateurs

Spécifiez un ou plusieurs commutateurs dans la ligne de commande du programme d’installation. Par exemple :

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>Commutateur</td><td>Description</td><td>Commentaires</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Exécutez le programme d’installation pour installer, réparer ou désinstaller <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, ou avec <code>/layout</code>, créez une copie locale complète du package d’installation dans le répertoire spécifié.</p></td><td>Par défaut, l’interface utilisateur et toutes les invites sont affichées lors de l’installation. Si aucun répertoire n’est spécifié sur une nouvelle installation, <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code> est supposé. Si <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> est déjà installé, le programme d’installation présuppose le même emplacement que l’installation actuelle.</td></tr><tr><td><code>/passive</code></td><td><p>Exécutez le programme d’installation avec un minimum d’interface utilisateur et aucune invite.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> ne démarre pas automatiquement dans le cas d’une installation en mode <code>/passive</code>. Pour démarrer <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, ouvrez l’application manuellement.</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Exécutez le programme d’installation en mode automatisé complètement silencieux. Aucune interface utilisateur ou invite n’est affichée.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> ne démarre pas automatiquement dans le cas d’une installation en mode <code>/silent</code> ou <code>/quiet</code>. Pour démarrer <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, ouvrez l’application manuellement.<p class="note"><b>Remarque&nbsp;:</b> Utilisez soit <code>/silent</code> soit <code>/quiet</code>, mais pas les deux.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Exécutez le programme d’installation sans redémarrer Windows, même si un redémarrage est nécessaire.</p></td><td><p class="note"><strong>Remarque&nbsp;:</strong>&nbsp;dans certains cas rares, un redémarrage ne peut pas être supprimé, même lorsque cette option est utilisée. Ce phénomène est plus susceptible de se produire lorsqu’un redémarrage précédent du système a été ignoré, par exemple, lors de l’installation d’un autre logiciel.</p></td></tr></tbody></table>

## Qui peut le faire?

Un utilisateur doté d’un accès administrateur sur l’ordinateur.