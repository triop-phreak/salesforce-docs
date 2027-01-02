---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a88f81af7e987a2ca3ac0280b7338aa9820f4ffe429f234125967547ac9bce1
title: Commutateurs d’installation et propriétés pour tabcmd (Windows)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/fr-ca/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30f64cbb468be823595a3141f594b191c186e08f8b84a8db42c87a3c3cc9af26
description: Reference for install switches and properties for tabcmd on Windows.
---
[Passer au contenu principal](#main-content)

# Commutateurs d’installation et propriétés pour tabcmd (Windows)

**Important :** Entre août 2024 et mars 2025, les sites Tableau Cloud ont été migrés vers[Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce. À la suite de la migration, tabcmd 1.0 n’est plus pris en charge. Planifiez votre migration vers tabcmd 2.0 dès que possible pour vous assurer que vous ne serez pas affecté. Ce retrait n’aura aucun impact sur Tableau Server.

**Remarque :** dans la plupart des cas, vous devez utiliser l’utilitaire de ligne de commande tabcmd 2.0 (tabcmd 2.0) avec Tableau Cloud. Tabcmd 2.0 est disponible sur [Tableau tabcmd](https://tableau.github.io/tabcmd). Cette nouvelle version vous permet d’ : exécuter des commandes tabcmd sur MacOS et Linux de vous authentifier à l’aide de jetons d’accès personnels (PAT), ce qui vous permet d’être conforme à l’authentification multifacteur (MFA). La version 2.0 repose sur des points de terminaison publics disponibles dans le client Tableau Server (TSC) basé sur Python.

Vous pouvez utiliser les commutateurs suivants lors de l’installation de l’utilitaire Tableau Server Command Line Utility (tabcmd) version 2019.4.0 ou ultérieure depuis la ligne de commande sous Windows.

**Remarque :** il n’y a pas de commutateurs équivalents pour la version Linux de la commande tabcmd installer.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Commutateur</td><td>Description</td><td>Commentaires</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Exécutez le programme d’installation pour installer, réparer ou désinstaller tabcmd, ou avec <code>/layout</code>, créez une copie locale complète du package d’installation dans le répertoire spécifié.</p></td><td>Par défaut, l’interface utilisateur et toutes les invites sont affichées lors de l’installation. Si aucun répertoire n’est spécifié sur une nouvelle installation, <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code> est supposé.</td></tr><tr><td><code>/passive</code></td><td><p>Exécutez le programme d’installation avec un minimum d’interface utilisateur et aucune invite.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Exécutez le programme d’installation en mode automatisé complètement silencieux. Aucune interface utilisateur ou invite n’est affichée.</p></td><td><p class="note"><b>Remarque&nbsp;:</b> Utilisez soit <code>/silent</code> soit <code>/quiet</code>, mais pas les deux.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Exécutez le programme d’installation sans redémarrer Windows, même si un redémarrage est nécessaire.</p></td><td><p class="note"><strong>Remarque&nbsp;:</strong>&nbsp;dans certains cas rares, un redémarrage ne peut pas être supprimé, même lorsque cette option est utilisée. Ce phénomène est plus susceptible de se produire lorsqu’un redémarrage précédent du système a été ignoré, par exemple, lors de l’installation d’un autre logiciel.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Enregistrez les détails sur le chemin d’accès et le fichier spécifiés.</p><p>Par défaut, les fichiers journaux sont créés dans le dossier <code>%TEMP%</code> avec une convention d’appellation <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Si aucun emplacement de fichier n’est spécifié, le fichier journal est écrit sur le dossier TEMP (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>) de l’utilisateur. Après l’installation, consultez ce fichier journal pour vérifier qu’il n’y a pas d’erreurs.</p><p>Exemple&nbsp;: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Propriété</td><td>Description</td><td>Commentaires</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acceptez le contrat de licence de l’utilisateur final (CLUF). Requis pour une installation calme, silencieuse et passive. 1 = accepter le CLUF, 0 = ne pas accepter le CLUF.</td><td><p>S’il n’est pas inclus lorsque vous utilisez <code>/passive</code>, <code>/silent</code> ou <code>/quiet</code>, le programme d’installation échoue en silence.</p><p>S’il est inclus mais défini sur 0, l’installation échoue.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Installez tabcmd sur un emplacement d’installation spécifié autre que par défaut.</td><td><p>Spécifie l’emplacement d’installation de tabcmd. Si la commande n’est pas utilisée, tabcmd est installé sur <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Exemple&nbsp;: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>