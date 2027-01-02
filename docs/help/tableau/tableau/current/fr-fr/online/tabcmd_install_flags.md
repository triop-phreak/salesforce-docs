---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74a88a469766341dcc016ec5fd67e5af85da9ca6a531592d5910e62c74e4c6fb
title: Commutateurs d’installation et propriétés pour tabcmd (Windows)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/fr-fr/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93419ac7351cab6e1482869c57ce5264610cdd4ee934efb782759946eee50ac7
description: Reference for install switches and properties for tabcmd on Windows.
---
[Passer au contenu principal](#main-content)

# Commutateurs d’installation et propriétés pour tabcmd (Windows)

**Important :** entre août 2024 et mars 2025, les sites Tableau Cloud ont été migrés vers [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce. À la suite de la migration, tabcmd 1.0 n’est plus pris en charge. Planifiez votre migration vers tabcmd 2.0 dès que possible pour éviter d’être impacté. Ce retrait n’aura pas d’impact sur Tableau Server.

**Remarque :** dans la plupart des cas, vous devez utiliser l’utilitaire de ligne de commande tabcmd 2.0 (tabcmd 2.0) avec Tableau Cloud. L’utilitaire tabcmd 2.0 est disponible sur [Tableau tabcmd](https://tableau.github.io/tabcmd). Cette nouvelle version vous permet d’exécuter des commandes tabcmd sur MacOS et Linux et de vous authentifier à l’aide de jetons d’accès personnels (PAT), ce qui garantit votre conformité en matière d’authentification multifacteur (MFA). La version 2.0 repose sur des points de terminaison publics disponibles dans le client Tableau Server (TSC) basé sur Python.

Vous pouvez utiliser les commutateurs suivants lors de l’installation de l’utilitaire Tableau Server Command Line Utility (tabcmd) version 2019.4.0 ou ultérieure depuis la ligne de commande sous Windows.

**Remarque :** il n’y a pas de commutateurs équivalents pour la version Linux de la commande tabcmd installer.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Commutateur</td><td>Description</td><td>Commentaires</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Exécutez le programme d’installation pour installer, réparer ou désinstaller tabcmd, ou avec <code>/layout</code>, créez une copie locale complète du package d’installation dans le répertoire spécifié.</p></td><td>Par défaut, l’interface utilisateur et toutes les invites sont affichées lors de l’installation. Si aucun répertoire n’est spécifié sur une nouvelle installation, <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code> est supposé.</td></tr><tr><td><code>/passive</code></td><td><p>Exécutez l’installation avec un minimum d’interface utilisateur et aucune invite.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Exécutez l’installation en mode automatisé complètement silencieux. Aucune interface utilisateur ou invite n’est affichée.</p></td><td><p class="note"><b>Remarque&nbsp;:</b> Utilisez soit <code>/silent</code> soit <code>/quiet</code>, mais pas les deux.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Exécutez l’installation sans redémarrer Windows, même si un redémarrage est nécessaire.</p></td><td><p class="note"><strong>Remarque :</strong>&nbsp;dans certains cas rares, un redémarrage ne peut pas être supprimé, même lorsque cette option est utilisée. Ce phénomène est plus susceptible de se produire lorsqu’un redémarrage précédent du système a été ignoré, par exemple, lors de l’installation d’un autre logiciel.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Enregistrez les informations sur le chemin d’accès et le fichier spécifiés.</p><p>Par défaut, les fichiers journaux sont créés dans le dossier <code>%TEMP%</code> avec une convention d’appellation <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Si aucun emplacement de fichier n’est spécifié, le fichier journal est écrit sur le dossier TEMP (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>) de l’utilisateur. Après l’installation, consultez ce fichier journal pour vérifier qu’il n’y a pas d’erreurs.</p><p>Exemple&nbsp;: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Propriété</td><td>Description</td><td>Commentaires</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Accepter le contrat de licence de l’utilisateur final (CLUF). Requis pour une installation calme, silencieuse et passive. 1 = accepter le CLUF, 0 = ne pas accepter le CLUF.</td><td><p>S’il n’est pas inclus lorsque vous utilisez <code>/passive</code>, <code>/silent</code> ou <code>/quiet</code>, le programme d’installation échoue en silence.</p><p>S’il est inclus mais défini sur 0, l’installation échoue.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Installez tabcmd sur un emplacement d’installation spécifié autre que par défaut.</td><td><p>Spécifie l’emplacement d’installation de tabcmd. Si la commande n’est pas utilisée, tabcmd est installé sur <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Exemple&nbsp;: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>