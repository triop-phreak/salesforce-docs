---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3544e853328af77b0a72bbbae3855dde309bea6c5dfe7621d6a91c8d88250314
title: Résoudre les problèmes liés à votre installation Tableau Desktop ou Tableau Prep Builder
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3640bf19abb176444db5052437c51aee84f29a0d75e245bf9ea8956562a9c1d3
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à votre installation Tableau Desktop ou Tableau Prep Builder

Lorsque vous activez Tableau Desktop ou Tableau Prep Builder, il peut arriver que l’activation ne se déroule pas exactement comme prévu. Dans cet article, vous trouverez des informations sur la résolution des problèmes éventuels et des suggestions pour les résoudre.

## Recherche dans la Base de connaissances de support

Pour vous aider à trouver rapidement la réponse à vos questions, vous pouvez effectuer une recherche dans la Base de connaissances de Tableau. La Base de connaissances contient des techniques de dépannage que vous pouvez utiliser pour résoudre les problèmes, décrit les problèmes connus qui ont été résolus et fournit des réponses aux questions fréquemment posées.

1. Pour rechercher des articles de dépannage, accédez à la [Base de connaissances](https://www.tableau.com/fr-fr/support/knowledgebase).
2. Entrez une description.
3. Dans la page Support, choisissez Base de connaissances dans l’onglet Source.

![Un formulaire avec des champs pour filtrer les résultats par produit, version, source et rubrique.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_kb_choose.png)

## Réparer une installation (Windows uniquement)

Une réparation d’une installation consiste à installer une nouvelle version de la même version sur l’installation existante. La réparation d’une installation maintient le logiciel en état de fonctionnement en remplaçant les fichiers modifiés et en réinstallant les fichiers manquants.

Pour exécuter la réparation d’une installation :

1. Accédez à Panneau de configuration > Programmes > Programmes et fonctionnalités.
2. Sélectionnez un programme Tableau dans la liste.
3. Faites un clic droit sur Désinstaller/Modifier.
4. Dans la fenêtre Modifier la configuration qui s’affiche, cliquez sur Réparer et attendez la fin du processus de réparation.

## Créer un journal d’installation

Si vous travaillez avec l’assistance de Tableau, il se peut qu’ils vous demandent des fichiers journaux de votre installation. Tableau Desktop ou Tableau Prep Builder peut tenir un journal du processus d’installation. La journalisation est activée par défaut pour le programme d’installation de Tableau sur Windows et Mac. Par défaut, les fichiers journaux sont stockés dans le dossier temporaire de l’utilisateur (l’emplacement spécifié dans la variable d’environnement `%temp%`) pour Windows et dans `/private/var/log` pour Mac. Il est conseillé de conserver les fichiers journaux du processus d’installation afin de disposer d’une aide au dépannage en cas de problèmes. Vous pouvez ainsi analyser le fichier journal et rechercher les entrées incluant `Error` ou `Fail` pour vous aider à identifier le problème.

**Remarque :** lors de la connexion au niveau `DEBUG`, des informations complètes sur l’environnement sont collectées au démarrage de Tableau. Cela signifie que si une variable d’environnement contient des informations sensibles, elles peuvent être incluses dans un journal. La journalisation au niveau par défaut `INFO` ne recueille que des informations sur l’environnement sûr.

Pour modifier l’emplacement ou le nom des fichiers journaux, ou si vous n’êtes pas sûr que la journalisation soit activée, procédez comme suit. Vous devez activer la journalisation avant de démarrer l’installation.

1. Téléchargez le programme d’installation (fichier `.exe`).
2. Ouvrez une fenêtre de commande en tant qu’administrateur.
3. Naviguez jusqu’au répertoire sur lequel vous avez téléchargé le fichier du programme d’installation.
4. Exécutez la commande suivante :
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Remplacez `_installer_` par le nom du fichier du programme d’installation de Tableau et remplacez `_log_file_path_and_name_` par le chemin et le nom du fichier où vous souhaitez enregistrer le fichier journal d’installation.
    
    Par exemple :
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Résoudre les erreurs Internet

Tableau Desktop et Tableau Prep Builder ont besoin de certains paramètres de pare-feu et de proxy pour charger les cartes, pour charger les pages Web et pour traiter les demandes de licence. Si vous rencontrez l’une des erreurs suivantes, l’administrateur du réseau de l’organisation doit apporter des modifications aux paramètres de configuration du proxy Web et du pare-feu sur le réseau.

- Le processus d’octroi de licence exige une activation hors ligne.
- Il arrive que des cartes apparaissent vides dans Tableau Desktop.
- Les pages Web contenues dans les tableaux de bord ne se chargent pas.
- La carte en ligne ne se charge pas.

Pour des informations sur la configuration de l’accès Internet pour Tableau Desktop, consultez [Adresses, proxys et ports requis](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_proxy.htm).[Adresses, proxys et ports requis](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_proxy.htm)

## Résoudre les erreurs de mémoire

S’il est à court de mémoire sur l’ordinateur, Tableau affiche une erreur de mémoire insuffisante. Les facteurs suivants peuvent avoir un impact sur la mémoire lors de l’utilisation de Tableau Desktop ou Tableau Prep Builder.

- Version de Tableau Desktop.
    
    - Si vous installez Tableau Desktop 64 bits sur un système d’exploitation Windows 64 bits, Tableau peut accéder à 8 To de mémoire système au maximum.
- Taille et type des données analysées. Par exemple, un grand tableau croisé présentant de nombreuses colonnes et des millions de lignes de valeurs ou une vue avec une multitude de repères peut rapidement épuiser la mémoire.
- Autres applications en cours d’exécution sur l’ordinateur.
- Système d’exploitation de l’ordinateur.

### Solutions possibles

Pour résoudre les problèmes d’insuffisance de la mémoire, vous pouvez envisager de mettre à niveau le système d’exploitation ou la version de Tableau à un ordinateur 64 bits. Tableau pourra ainsi accéder à une quantité supérieure de mémoire système.

Vous pouvez également vérifier les données de vos classeurs et la manière dont vous agrégez ces données lorsque vous les affichez dans des vues. Au lieu d’afficher de nombreuses lignes de valeurs, ce qui peut nécessiter un grand nombre de défilements d’écran pour consulter les données, pensez à afficher plus de données de type résumé. Tableau Desktop est plus efficace et utilise moins de mémoire lorsque les données de la vue offrent une perspective générale et vous permettent d’explorer en cascade des zones spécifiques pour en afficher les détails.

Pour des informations sur l’optimisation des performances de votre classeur, consultez [Optimiser les performances du classeur](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#performance_tips.htm) dans l’aide de Tableau.

## Résoudre les problèmes d’installation de Tableau Desktop Free Edition

Si vous installez Tableau Desktop Free Edition sur un ordinateur sur lequel une version sous licence de Tableau Desktop était précédemment installée et que vous utilisez la gestion des licences basée sur la connexion (LBLM), il se peut que l’option « Utiliser Tableau gratuitement » ne s’affiche pas après l’installation. Si tel est le cas, vous pouvez désactiver LBLM sur l’ordinateur et l’option devrait s’afficher.

## Résoudre les problèmes d’ouverture ou d’enregistrement de fichiers sur un ordinateur Dell (Tableau Desktop uniquement)

Si vous avez installé Tableau Desktop sur un ordinateur Dell et qu’une version plus ancienne de l’application Dell Backup and Recovery (DBAR) est installée sur cet ordinateur, Tableau peut se fermer de manière inattendue lorsque vous tentez d’ouvrir ou d’enregistrer un classeur, ou d’accéder à une source de données. En effet, le logiciel Dell Backup and Recovery interfère avec les opérations d’ouverture et de fermeture dans la version 64 bits de Tableau Desktop. Pour plus d’informations sur la résolution de ce problème, consultez l’article [Erreur « Tableau a cessé de fonctionner » lors de l’ouverture ou de l’enregistrement d’un fichier sur un ordinateur Dell](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell?lang=fr-fr) dans la base de connaissances de Tableau.

## Résoudre les problèmes des mises à jour de maintenance (Tableau Desktop uniquement)

Tableau fournit régulièrement des mises à jour de maintenance pour toutes les versions actuellement prises en charge de Tableau Desktop. Le tableau suivant énumère les différentes raisons pour lesquelles les mises à jour de maintenance ne peuvent pas être installées sur une version spécifique installée de Tableau Desktop.

<table class="simple-table"><tbody><tr><th>Raison</th><th>Description</th><th>Résolution</th></tr><tr><td>Il se peut que votre contrat de maintenance produit ait expiré.</td><td>Vous pouvez choisir d’acheter des services de support et de maintenance pour bénéficier d’un accès continu aux mises à jour de produit, au support technique et autres avantages, mais ce service doit être renouvelé.</td><td>Pour des informations sur le renouvellement de votre contrat de maintenance produit, consultez la section <a href="https://www.tableau.com/fr-fr/support/product-renewal-faqs" target="_blank">FAQ sur le renouvellement des produits</a> sur le site Web de Tableau.</td></tr><tr><td>La date de maintenance de votre clé de produit n’est pas à jour.</td><td>Si vous savez que vos services de maintenance sont en cours, vous devrez peut-être mettre à jour la date d’expiration du contrat de maintenance pour votre clé produit.</td><td>Pour mettre à jour la date de la clé produit en fonction de la date d’expiration de votre contrat de maintenance en cours, ouvrez <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> et sélectionnez <span class="uicontrol">Aide</span> &gt; <span class="uicontrol">Gérer les clés produit</span>.<p>Sélectionnez la clé produit puis cliquez sur <span class="uicontrol">Actualiser</span>. Fermez, puis redémarrez <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p>Si cela ne permet pas de résoudre le problème ou si la date du contrat de maintenance n’est pas correcte, contactez le support Tableau.</p></td></tr><tr><td>Il existe un délai entre la distribution de la version de maintenance et l’invite à mettre à jour.</td><td>Plusieurs jours peuvent s’écouler entre la distribution initiale d’une version de maintenance et sa mise à disposition via le processus de mise à jour du produit. Les utilisateurs et les administrateurs ont ainsi le temps d’évaluer et de tester la version dans leur environnement avant de l’installer.</td><td>Si vous ne souhaitez pas attendre le processus de mise à jour automatique de produit, vous pouvez vous connecter au <a href="http://customer.tableau.com/" target="_blank">Portail clients</a> de Tableau pour télécharger la toute dernière version de maintenance. Pour des informations sur le téléchargement de produits, consultez <a href="https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Installer depuis l’interface utilisateur</a> dans ce guide.</td></tr><tr><td>Les mises à jour de produit sont désactivées.</td><td>En tant qu’utilisateur ou qu’administrateur, vous pouvez désactiver les mises à jour automatiques de produit. Vous pouvez ainsi contrôler à quel moment les mises à jour de produit sont distribuées aux ordinateurs. La désactivation de cette option désactive l’option de menu <span class="uicontrol">Activer les mises à jour automatiques de produit</span>. Elle désactive également l’option de menu <span class="uicontrol">Rechercher les mises à jour du produit</span>.</td><td>Si vous êtes un utilisateur, ouvrez <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, accédez à <span class="uicontrol">Aide</span> &gt; <span class="uicontrol">Paramètres et Performances</span> et désélectionnez la case à cocher à côté de <span class="uicontrol">Activer les mises à jour automatiques de produit</span>, puis redémarrez Tableau. Si votre administrateur a désactivé les mises à jour de produit pour votre instance de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, cette option n’est pas disponible.<p>Si vous êtes un administrateur, vous pouvez activer ou désactiver les mises à jour de produit pour vos utilisateurs. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_product_updates_admin.htm" class="xref">Contrôler les mises à jour du produit pour Tableau Desktop</a> dans ce guide.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> est encore ouvert sur l’ordinateur.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ne recherche les mises à jour qu’au démarrage.</td><td>Quittez, puis redémarrez <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Lors de son redémarrage, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> recherche les mises à jour du produit.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ne peut pas communiquer avec le serveur de mise à jour du produit Tableau.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> doit pouvoir accéder au fichier TableauAutoUpdate.xml pour rechercher les mises à jour du produit.</td><td>Assurez-vous que l’ordinateur peut accéder au fichier TableauAutoUpdate.xml et que le fichier ne contient pas un message d’erreur au lieu des informations de mise à jour de Tableau. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_product_updates_admin.htm" class="xref">Contrôler les mises à jour du produit pour Tableau Desktop</a> dans ce guide.</td></tr></tbody></table>