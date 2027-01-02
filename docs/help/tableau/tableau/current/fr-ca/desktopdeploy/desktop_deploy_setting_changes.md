---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31e0a7627f628694e8690d703b8a3ed48d333868494e9cadeea48d0c7f8403ee
title: Modifier les paramètres d’installation après l’installation
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/desktopdeploy/desktop_deploy_setting_changes.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_setting_changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bdf39e7d44980dc236609177e9e71a8a2255391f6aed800523b1c964705230f
description: Change Tableau Desktop installation settings after install, like language and repository location.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Modifier les paramètres d’installation après l’installation

Lorsque vous installez Tableau Desktop et Tableau Prep Builder, plusieurs fonctionnalités sont activées par défaut. Par exemple, avec Tableau Desktop, les mises à jour automatiques de produits ou la possibilité d’enregistrer automatiquement les classeurs de l’utilisateur sont incluses dans l’installation. Par contre, il peut y avoir quelques fonctionnalités auxquelles vous ne souhaitez pas que les utilisateurs puissent accéder, par exemple la possibilité de téléverser les fichiers de vidage sur incident et les fichiers journaux. En tant qu’administrateur, vous pouvez désactiver certaines de ces fonctionnalités.

Sous Windows, vous pouvez également configurer un contenu personnalisé à afficher dans le volet Découverte, remplacer des classeurs d’accélérateur par défaut par des exemples de classeurs personnalisés et désactiver certaines fonctions pendant l’installation. Pour une liste de ces fonctionnalités, consultez [Installer depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#installer_properties) dans Installer Tableau Desktop et Tableau Prep Builder depuis la ligne de commande.

Sous Mac, vous pouvez configurer un contenu personnalisé à afficher dans le volet Découverte, remplacer des classeurs d’accélérateur par défaut par des classeurs personnalisés et désactiver certaines fonctionnalités uniquement après l’installation. Pour configurer un contenu personnalisé pour le volet Découverte, remplacer des exemples de classeurs par défaut par des classeurs personnalisés, ou pour modifier les paramètres après l’installation (tant sous Windows que sous Mac), vous pouvez modifier le registre ou le fichier `.plist`, puis redémarrer l’application pour voir vos modifications.

Pour déployer les modifications sur les ordinateurs distants, vous pouvez exporter les paramètres depuis le registre (Windows) ou le fichier .plist (Mac), modifier les paramètres que vous souhaitez désactiver, puis utiliser le fichier modifié pour créer un script automatisé qui distribue les mises à jour sur chaque ordinateur personnel où Tableau Desktop est installé.

> [!IMPORTANT]
> 
> **Important :** veillez à toujours faire une sauvegarde du fichier de registre avant de lui apporter une quelconque modification. Une modification incorrecte du registre Windows peut endommager votre ordinateur.

## Configurer la langue d’affichage (facultatif)

Lorsque vous exécutez Tableau Desktop ou Tableau Prep Builder pour la première fois, le logiciel reconnaît les Paramètres régionaux utilisateur de votre ordinateur et utilise la langue appropriée si celle-ci est prise en charge. Si vous utilisez une langue non prise en charge, l’application utilise l’anglais par défaut.

Pour Tableau Prep Builder, le format d’affichage des nombres et des dates est basé sur les paramètres régionaux du système d’exploitation de l’ordinateur sur lequel l’application est installée. Pour Tableau Desktop, vous pouvez configurer la mise en forme des dates et des nombres pour vos classeurs. Pour plus d’informations, consultez [Langue et paramètres régionaux](https://help.tableau.com/current/pro/desktop/fr-ca/workbook_language.htm) dans l’aide utilisateur de Tableau.

Pour configurer Tableau Desktop ou Tableau Prep Builder de manière à afficher l’interface utilisateur (menus, messages, etc.) dans une langue différente, procédez comme suit, puis redémarrez l’application pour appliquer la modification.

1. Sélectionnez Aide dans le menu du haut.
2. Sélectionnez Sélectionner la langue.
3. Sélectionnez la langue dans la liste.

## Modifier l’emplacement de Mon référentiel Tableau (facultatif)

Pendant l’installation, Tableau Desktop et Tableau Prep Builder créent automatiquement une structure de dossier Mon référentiel Tableau <application> dans le dossier Documents de votre ordinateur. Si vous devez déplacer ce référentiel vers un autre emplacement, par exemple parce que vos données sont stockées sur un serveur réseau plutôt que sur votre ordinateur local, vous pouvez spécifier un nouvel emplacement et pointer Tableau Desktop ou Tableau Prep Builder vers le nouveau dossier.

Lorsque vous configurez un nouvel emplacement pour votre référentiel, vous devez respecter les règles suivantes :

- Le nouveau dossier doit être un répertoire.
- Vous devez être autorisé à écrire sur ce nouveau dossier.
- Le nouveau dossier ne peut pas se trouver dans la structure de dossier existante Mon référentiel Tableau.

**Remarque :** modifier l’emplacement du référentiel ne déplace pas les fichiers contenus dans le référentiel d’origine. Tableau crée un nouveau référentiel, dans lequel vous pouvez stocker vos fichiers.

1. Ouvrez Tableau Desktop ou Tableau Prep Builder.
2. Dans le menu supérieur, sélectionnez Fichier \>Emplacement du référentiel.
3. Dans la boîte de dialogue Sélectionner le dossier du référentiel, sélectionnez un nouveau dossier qui servira de nouvel emplacement de référentiel.
4. Redémarrez l’application de manière à utiliser le nouveau référentiel.

## Configurer le volet Découverte pour afficher un contenu personnalisé (Tableau Desktop uniquement)

Par défaut, Tableau fournit des renseignements tels que des liens vers des formations, des articles de blogue et des visualisations publiques dans le volet Découverte de Tableau Desktop pour aider vos utilisateurs dans leur prise en main de Tableau. Le volet Découverte s’affiche au lancement et persiste sur la page d’accueil afin que ces liens et renseignements soient toujours à la portée de vos utilisateurs.

![Volet Découverte de Tableau.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/custom_discover_pane1.png)

Toutefois, vous pouvez utiliser le volet Découverte pour afficher un contenu spécifique à votre entreprise. Vous pouvez ainsi créer votre propre page Web pour votre contenu hébergé sur un serveur Web que vous fournissez en utilisant une URL compatible https, puis utiliser la clé DiscoverPane et une valeur DiscoverPaneURL pour remplacer le contenu par défaut fourni par Tableau par le contenu de votre page Web personnalisée.

**Remarque :** pour des résultats optimaux, n’utilisez pas de pages Web qui incluent javascript ou des redirections.

![Volet Découverte de Tableau.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/custom_discover_pane2.png)

Pour vous aider à démarrer rapidement, Tableau Desktop propose un [modèle](https://github.com/tableau/discover-pane-template) qui reprend la même disposition que le volet Découverte fourni par Tableau. Il suffit de télécharger le modèle et de remplacer les liens par votre contenu personnalisé. Le modèle comprend une section pour les métriques, la structure de la disposition et les liens vers le contenu.

### Windows

Vous pouvez configurer le volet Découverte pour qu’il pointe vers votre page Web personnalisée pendant l’installation à l’aide de la ligne de commande en ajoutant la propriété `DISCOVERPANEURL="<https://YourWebPage.com>"` à la ligne de commande. Si vous souhaitez configurer le volet Découverte pour utiliser votre contenu personnalisé une fois l’installation terminée, suivez les étapes ci-dessous. Redémarrez l’application pour voir vos modifications.

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`).
3. Accédez au chemin d’accès du registre suivant :
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. Par exemple `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2020.1`
4. Faites un clic droit sur votre version de Tableau et sélectionnez Nouveau > Clé et nommez-la DiscoverPane.
5. Dans le volet droit de la nouvelle clé DiscoverPane, cliquez avec le bouton droit de la souris et sélectionnez Nouveau > Valeur de chaîne et nommez-la DiscoverPaneURL.
6. Faites un clic droit sur la nouvelle chaîne DiscoverPaneURL et sélectionnez Modifier. Ensuite, dans la boîte de dialogue Modifier la chaîne, dans le champ Données de valeur, entrez l’URL de votre page Web personnalisée. Votre contenu doit être hébergé en utilisant une URL compatible https. L’utilisation d’une URL avec http n’est pas prise en charge.
    
     Par exemple `https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`.
    
    ![Éditeur de registre affichant les répertoires et les paramètres de divers logiciels, dont Tableau.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/custom_discover_pane_Regedit.png)
7. Pour rétablir le contenu Tableau Desktop par défaut du volet Découverte, modifiez la valeur DiscoverPaneURL et effacez l’URL de la page Web personnalisée que vous avez saisie, en laissant le champ Valeurs de données vide. Lorsque vous redémarrez Tableau Desktop, le volet Découverte affiche le contenu Tableau par défaut.

### Mac

Modifiez le fichier /Users/<local user>/Library/Preferences/com.tableau.Tableau-<version>.plist en ajoutant une clé DiscoverPane et une valeur DiscoverPaneURL. Redémarrez l’application pour voir vos modifications.

1. Définissez la valeur sur votre URL personnalisée en exécutant la commande suivante depuis l’invite de commande du terminal. Utilisez la même capitalisation que celle indiquée ci-dessous.
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL <https://YourWebPageURL>`
    
    Par exemple, dans Tableau Desktop 2020.1, utilisez cette commande :
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`
2. Pour réinitialiser le volet Découverte au contenu Tableau Desktop par défaut, exécutez cette commande :
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL " "`
    
    Lorsque vous redémarrez Tableau Desktop, le volet Découverte affiche le contenu Tableau par défaut.

## Remplacer des classeurs d’accélérateur par des classeurs personnalisés (Tableau Desktop uniquement)

Par défaut, Tableau fournit trois accélérateurs complets pour aider les utilisateurs à explorer Tableau. (Avant la version 2022.2, ces accélérateurs étaient appelés des exemples de classeurs.) À partir de la version 2021.3, vous pouvez créer jusqu’à 5 classeurs complets destinés à vos utilisateurs spécifiques et remplacer les accélérateurs fournis par Tableau sur la page de démarrage, dans la section Accélérateurs, par vos classeurs personnalisés.

**Remarque :** lors de l’installation de Tableau Server, vous pouvez choisir d’inclure des exemples de classeurs dans le site par défaut. Si vous avez coché l’option Inclure des exemples lors de l’installation, vous pouvez publier des exemples de classeurs personnalisés depuis Tableau Desktop dans le projet Tableau Samples sur votre serveur.

![Accélérateurs Tableau proposés sur la page de connexion.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_custom_samples.png)

Les exemples de classeurs personnalisés doivent répondre aux exigences suivantes :

- Vous pouvez inclure un maximum de 5 exemples de classeurs à la fois.
- Seuls les fichiers de classeurs complets (.twbx) sont pris en charge.
- Les classeurs doivent être stockés dans un répertoire sur une machine locale pour laquelle Tableau et l’utilisateur disposent d’un accès en lecture. Les répertoires réseau ne sont pas pris en charge.
- Les noms de fichiers de classeur ne peuvent pas contenir les caractères ’, ", <, > ou &.

**Remarque :** les exemples personnalisés ne sont pas conservés lors de la mise à niveau vers une nouvelle version (par exemple 2021.4). Vous devez spécifier le chemin de fichier de vos échantillons personnalisés lors de l’installation de votre mise à niveau via la ligne de commande ou modifier le registre (Windows) ou le fichier .plist (MacOS) après la mise à niveau.

### Avant de commencer

**Windows et Mac**

Créez un répertoire sur votre ordinateur local où sont stockés les exemples et ajoutez jusqu’à 5 exemples de fichiers de classeurs (.twbx).

Vous pouvez remplacer les fichiers de classeurs selon vos besoins, mais 5 classeurs au maximum peuvent s’afficher sur la page de démarrage. Pour plus d’informations sur le remplacement des classeurs personnalisés, consultez [Gérer les classeurs personnalisés](#manage_custom_samples).

### Windows

**Depuis la ligne de commande**

Lors de l’installation depuis la ligne de commande, ajoutez la propriété `CUSTOMSAMPLESDIR="path to directory"`.

Par exemple : `tableauDesktop-64bit-2021-3-0.exe /quiet /norestart ACCEPTEULA=1 CUSTOMSAMPLESDIR="C:\Users\mkim\Documents\My Tableau Repository\CustomSamples"`

Lorsque vous lancez Tableau Desktop, vous devriez voir vos exemples personnalisés sur la page de démarrage.

**Post-installation à partir du registre**

Pour configurer le répertoire des exemples personnalisés une fois l’installation terminée, suivez les étapes ci-dessous. Redémarrez l’application pour voir vos modifications.

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`).
3. Accédez au chemin d’accès du registre suivant :
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. Par exemple `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2021.3`
4. Créez un nouveau dossier nommé Samples . Cliquez avec le bouton droit sur le dossier de la version de Tableau, sélectionnez Nouveau > Clé, puis renommez le nouveau dossier.
    
    ![Un menu de version Tableau affichant des options pour créer une nouvelle clé.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_custom_samples1.png)
5. Cliquez avec le bouton droit sur le dossier Samples que vous venez de créer et sélectionnez Nouveau > Valeur de chaîne et nommez-le CustomSamplesDir .
    
    ![Un menu déroulant avec des options telles que « Nouveau », « Rechercher... » et « Supprimer ».](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_custom_samples2.png)
6. Faites un clic droit sur la nouvelle chaîne CustomSamplesDir et sélectionnez Modifier. Ensuite, dans la boîte de dialogue Modifier la chaîne, dans le champ Données de la valeur, entrez le chemin complet d’accès du fichier Windows vers le répertoire que vous avez configuré précédemment.
    
    ![Un volet de l’éditeur de registre affichant une hiérarchie de dossiers et de fichiers.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_custom_samples3.png)
7. Redémarrez Tableau Desktop pour voir vos modifications. La section s’intitule désormais Vos classeurs personnalisés.
    
    ![Page de connexion Tableau avec des classeurs personnalisés.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_custom_samples4.png)
8. Pour rétablir le contenu Tableau Desktop par défaut, modifiez la valeur CustomSamplesDir et effacez le chemin d’accès du répertoire que vous avez saisi, en laissant le champ Valeurs de données vide. Lorsque vous redémarrez Tableau Desktop, la section Accélérateurs dans la page de démarrage affiche le contenu Tableau par défaut.

### Mac

Modifiez le fichier /Users/<local user>/Library/Preferences/com.tableau.Tableau-<version>.plist en ajoutant une clé Samples.CustomSamplesDir et la valeur du chemin d’accès du répertoire. Redémarrez l’application pour voir vos modifications.

1. Définissez la valeur sur votre répertoire d’exemples personnalisés en exécutant la commande suivante depuis l’invite de commande du terminal. Utilisez la même capitalisation que celle indiquée ci-dessous.
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir <your directory path>`
    
    Par exemple, dans Tableau Desktop 2021.3, utilisez cette commande :
    
    `defaults write com.tableau.Tableau-2021.3.0 Samples.CustomSamplesDir "/Users/mkim/Documents/My Tableau Repository/CustomSamples"`
2. Pour rétablir le contenu Tableau Desktop par défaut, exécutez cette commande :
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir " "`
    
    Lorsque vous redémarrez Tableau Desktop, la section Accélérateurs dans la page de démarrage affiche le contenu Tableau par défaut.

### Gérer les classeurs personnalisés

Lorsque vous ajoutez des exemples de classeurs personnalisés à Tableau Desktop, un fichier custom.manifest et des images miniatures des feuilles de calcul sont automatiquement générés dans le dossier d’exemples personnalisés que vous avez créé lorsque vous ouvrez l’application pour la première fois.

Lorsque vous remplacez des exemples de classeurs personnalisés par de nouveaux classeurs, vous devez supprimer le fichier custom.manifest afin qu’un nouveau fichier puisse être généré. La suppression des images miniatures des feuilles de calcul est facultative.

![Un volet qui affiche une liste de fichiers, y compris un document et plusieurs graphiques en courbes.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_custom_samples5.png)

1. Accédez au dossier des exemples personnalisés dans votre répertoire local.
2. Supprimez le fichier custom.manifest.
3. Supprimez du dossier des exemples personnalisés les classeurs et toutes les images miniatures des feuilles de calcul (facultatif) pour ces classeurs, ou déplacez-les.
4. Ajoutez vos nouveaux classeurs complets (.twbx) à votre dossier d’exemples personnalisés.
5. Redémarrez l’application.

## Désactiver les mises à jour de produits

La fonctionnalité de mises à jour de produits permet à vos utilisateurs de recevoir automatiquement des mises à jour de produits ou de rechercher et d’installer des mises à jour de maintenance à mesure qu’elles deviennent disponibles. Pour désactiver les mises à jour de produits après l’installation de Tableau Desktop, vous devez mettre à jour la clé `AutoUpdateAllowed` dans le registre (Windows) ou dans le fichier `.plist` (Mac) pour chaque ordinateur personnel sur lequel Tableau est installé.

### Windows

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`).
3. Définissez la clé de registre `AutoUpdateAllowed` sur `0`. Le tableau suivant répertorie l’emplacement de la clé pour différents produits.

<table><tbody><tr><td style="font-weight: bold;">Produit</td><td style="font-weight: bold;">Emplacement (Tableau et Windows 64 bits)</td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Public <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p>Tableau Reader</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Reader <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr></tbody></table>

Pour réactiver les mises à jour de produits, suivez la même procédure mais définissez la clé de registre sur `1` au lieu de `0`.

### Mac

Exécutez l’une des commandes suivantes à partir de l’invite de commande du terminal.

<table><thead><tr><th>Produit</th><th>Commande</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><code>defaults write com.tableau.Tableau-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code><p>Par exemple, dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>&nbsp;2019.1, utilisez cette commande&nbsp;:</p><p><code>defaults write com.tableau.Tableau-2019.1 AutoUpdate.AutoUpdateAllowed "0"</code></p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td><td><code>defaults write com.tableau.Tableau-Public-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr><tr><td>Tableau Reader</td><td><code>defaults write com.tableau.Tableau-Reader-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr></tbody></table>

Pour réactiver les mises à jour de produits, exécutez la même commande mais spécifiez `1` au lieu de `0`.

## Désactiver la récupération de fichiers

La fonctionnalité de récupération de fichiers permet à Tableau Desktop et Tableau Prep Builder (version 2020.3.3 et versions ultérieures) d’enregistrer les classeurs ou fichiers de flux de vos utilisateurs pour leur éviter de perdre leur travail en cas d’arrêt inattendu de l’application. Lorsque l’utilisateur rouvre Tableau, une boîte de dialogue s’affiche avec la liste des fichiers récupérés parmi lesquels il fait sa sélection. L’utilisateur peut ouvrir leurs fichiers récupérés et reprendre là où il s’était arrêté, ou il peut supprimer les fichiers qu’il ne souhaite pas conserver. S’il supprime les fichiers, toutes les modifications apportées depuis le dernier enregistrement sont ignorées.

S’il supprime tous les fichiers récupérés de la liste pour Tableau Desktop ou du dossier Flux récupérés pour Tableau Prep Builder, la boîte de dialogue de récupération ne s’affiche plus tant que de nouveaux fichiers récupérés n’ont pas été générés.

La fonctionnalité de récupération de fichiers est activée par défaut. Si vous souhaitez la désactiver, vous pouvez modifier le paramètre de la propriété `AUTOSAVE` (Tableau Desktop) ou du paramètre maestro.appSettings.autosave (Tableau Prep Builder). Cliquez sur l’onglet de votre produit pour afficher la procédure de désactivation de la récupération de fichiers.

Lorsque vous désactivez cette fonctionnalité, l’utilisateur n’a plus accès à l’option de menu Activer l’enregistrement automatique. Si vous souhaitez réactiver cette fonctionnalité après l’installation, vous devez déployer une mise à jour de registre (ou .plist pour Mac) afin de modifier le paramètre de propriété `AUTOSAVE` pour chaque ordinateur personnel sur lequel Tableau est installé. Pour savoir comment contrôler ce paramètre pendant l’installation depuis la ligne de commande, consultez la section [Installer depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#installer_properties).

Pour désactiver la récupération de fichiers après l’installation de Tableau Desktop, vous devez mettre à jour la clé `AutosaveAllowed` dans le registre (Windows) ou dans le fichier `.plist` (Mac) pour chaque ordinateur personnel sur lequel Tableau est installé.

### Windows

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau Desktop est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`).
3. Définissez la clé de registre `AutosaveAllowed` sur `0`.
    
    Emplacement de la clé de registre : `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Autosave`

Pour réactiver l’enregistrement de fichiers, suivez la même procédure, mais définissez la clé de registre `AutosaveAllowed` sur `1` au lieu de `0`.

### Mac

Exécutez la commande suivante à partir de l’invite de commande du terminal.

`defaults write com.tableau.Tableau-_<version>_ Autosave.AutosaveAllowed "0"`

Par exemple, dans Tableau Desktop 2020.3, utilisez cette commande :

`defaults write com.tableau.Tableau-2020.3 Autosave.AutosaveAllowed "0"`

Pour réactiver la récupération de fichiers, exécutez la même commande mais spécifiez `Autosave.AutosaveAllowed "1"` au lieu de `"0"`.

Pendant l’installation, vous pouvez désactiver la fonctionnalité de récupération de fichiers depuis la ligne de commande (Windows) ou en désélectionnant la case à cocher Activer la récupération sur incident à l’étape Type d’installation dans la section d’installation personnalisée (MacOS). Pour plus d’informations sur la désactivation de la fonctionnalité de récupération de fichiers pendant l’installation, consultez [Avant de commencer](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_download_and_install.htm#Install).

Pour activer ou désactiver la fonctionnalité de récupération de fichiers après l’installation de Tableau Prep Builder, vous devez modifier la propriété du paramètre `maestro.appSettings.autosave` pour chaque ordinateur sur lequel Tableau Prep Builder est installé.

### Windows

1. En tant qu’administrateur de l’ordinateur où Tableau Prep Builder est installé, accédez au dossier app. Par exemple :
    
    `C:\Program Files\Tableau\Tableau Prep Builder 2020.3\resources\app`
2. Dans le dossierapp, ouvrez le fichier `application.properties`.
3. Définissez `maestro.appSettings.autosave=false`

Pour réactiver la récupération de fichiers, suivez la même procédure mais définissez `maestro.appSettings.autosave=true`.

### Mac

1. Accédez à `/Library/Application Support/Tableau Prep Builder/`
2. Ouvrez le fichier `application.properties` dans un éditeur de texte.
3. Modifiez `maestro.appSettings.autosave=true` en `maestro.appSettings.autosave=false`
4. Enregistrez vos modifications et fermez le fichier.

Pour réactiver la récupération de fichiers, suivez la même procédure, mais en modifiant `maestro.appSettings.autosave=false` sur `maestro.appSettings.autosave=true`.

## Désactiver les rapports sur l’utilisation

Tableau recueille des données qui nous aident à savoir comment nos produits sont utilisés. Nous pouvons ainsi améliorer les fonctionnalités existantes et en développer de nouvelles. Toutes les données d’utilisation sont recueillies et traitées conformément à la [Politique de confidentialité](https://www.salesforce.com/fr/company/privacy/). Si vous ne souhaitez pas participer, vous pouvez désélectionner cette option pendant ou après l’installation.

Pour plus d’informations sur les types de données que nous recueillons, consultez [Données d’utilisation du produit Tableau](https://www.tableau.com/fr-ca/product-usage-data).

Si vous ne souhaitez pas participer, vous pouvez désactiver cette option en désélectionnant la case à cocher Désactiver pendant l’installation ou depuis la ligne de commande (Windows) en ajoutant une ligne de commande qui inclut la propriété `SENDTELEMETRY="0"`.

Pour plus d’informations sur la désactivation de cette option dans l’interface utilisateur, reportez-vous à [Installer depuis l’interface utilisateur](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_download_and_install.htm). Pour plus d’informations sur la désactivation de cette commande depuis la ligne de commande, consultez [Installer depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#Installer_options).

Même lorsque vous désactivez l’envoi de données d’utilisation du produit, certaines données de base du produit sont envoyées à Tableau. Si vous ne souhaitez pas envoyer ces données de base à Tableau, vous pouvez également désactiver cette option. Pour plus d’informations, consultez [Données de base sur les produits](https://help.tableau.com/current/desktopdeploy/fr-ca/usage_data_basic_product_data.htm).

Pour désactiver cette option après l’installation, effectuez l’une des procédures suivantes :

### Depuis le produit

1. Ouvrez Tableau Desktop.
2. Dans le menu supérieur, sélectionnez Aide\>Paramètres et performances.
3. Cliquez sur Ne pas envoyer les données d’utilisation du produit.
    
    ![Le sous-menu Paramètres et performances affichant l’option permettant de refuser le partage des données d’utilisation du produit.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_usage_data_optout.png)

### Depuis le registre

Pour désactiver la génération de rapports sur l’utilisation au niveau du système, suivez les instructions pour votre système d’exploitation.

**Windows**

Ouvrez une invite de commande et entrez la commande suivante :

`REG ADD "HKLM\Software\Tableau\<Tableau Version>\Telemetry" /v TelemetryEnabled /t REG_DWORD /d 0`

Sinon, suivez ces étapes :

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau Desktop est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`).
3. Définissez la clé de registre `TelemetryEnabled` sur `0`.
    
    Emplacement de la clé de registre : `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Telemetry`

Pour réactiver la génération de rapports sur l’utilisation, suivez la même procédure mais définissez la clé de registre sur `1` au lieu de `0`.

Mac

Exécutez la commande suivante à partir de l’invite de commande du terminal.

`defaults write com.tableau.Tableau-_<version>_ Telemetry.TelemetryEnabled "0"`

Par exemple, dans Tableau Desktop 2019.4, utilisez cette commande :

`defaults write com.tableau.Tableau-2019.4 Telemetry.TelemetryEnabled "0"`

Pour réactiver la génération de rapports sur l’utilisation, exécutez la même commande mais spécifiez `1` au lieu de `0`.

Pour désactiver cette option après l’installation, effectuez l’une des procédures suivantes :

### Depuis le produit

1. Ouvrez Tableau Prep Builder en tant qu’administrateur.
    
    - **Windows :** cliquez avec le bouton droit sur l’application et sélectionnez Exécuter en tant qu’administrateur.
    - **MacOS :** depuis l’invite de commandes du terminal, exécutez`sudo /Applications/Tableau\ Prep\ Builder\ <version>.app/Contents/MacOS/Tableau\ Prep\ Builder` .
2. Dans le menu supérieur, sélectionnez Aide\>Paramètres et performances.
3. Cliquez sur Ne pas envoyer les données d’utilisation du produit.
    
    **Remarque :** dans la version 2019.3.2 et antérieur, cliquez sur Partager les données d’utilisation pour améliorer Tableau Prep Builder pour désélectionner la case à cocher.
    
    ![Le sous-menu Paramètres et performances affichant l’option permettant de refuser le partage des données d’utilisation du produit.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_usage_data_optout.png)

#### Depuis le fichier de propriétés

**Windows**

1. Accédez au dossier de l’application dans le répertoire où Tableau Prep Builder est installé. Par exemple `C:\Program Files\Tableau\Tableau Prep Builder <version>\resources\app`
2. Ouvrez le fichier telemetryConfig.properties dans un éditeur de texte.
3. Modifiez `maestro.telemetry.enabled=true` en `maestro.telemetry.enabled=false`
4. Enregistrez vos modifications et fermez le fichier.

**Mac**

Pour Mac, ce paramètre est spécifique à l’utilisateur. Ce paramètre ne s’applique pas à d’autres utilisateurs sur le système sauf s’ils réinstallent l’application.

1. Accédez à `~/Library/Application Support/Tableau Prep Builder/`
2. Ouvrez le fichier telemetryConfig.properties dans un éditeur de texte.
3. Modifiez `maestro.telemetry.enabled=true` en `maestro.telemetry.enabled=false`
4. Enregistrez vos modifications et fermez le fichier.

## Désactiver la génération de rapports d’erreur

Si Tableau Desktop ou Tableau Prep Builder rencontre un problème et s’arrête de manière inattendue, des fichiers de vidage sur incident et des fichiers journaux sont générés et placés dans le dossier Fichiers journaux de votre Mon référentiel Tableau ou Mon référentiel Tableau Prep Builder. Cette option est activée par défaut.

Les données de ces fichiers peuvent inclure des renseignements spécifiques aux appareils, un instantané du contenu de la mémoire au moment de l’incident (ceci peut inclure les détails de l’activité de l’application, des identifiants de connexion de données, les actions prises par l’utilisateur ou les données utilisées dans Tableau), et des identifiants de l’utilisateur.

Si votre entreprise est soumise à des réglementations de confidentialité des données, vous pouvez désactiver cette option. Vous devrez effectuer différentes étapes pour désactiver cette option pour Tableau Desktop plutôt que Tableau Prep Builder. Cliquez sur les onglets ci-dessous pour afficher les instructions relatives à votre application.

Pour Tableau Desktop, la prochaine fois que l’utilisateur ouvre l’application, une boîte de dialogue s’ouvre et invite l’utilisateur à effectuer l’une des actions suivantes :

- Téléverser les fichiers d’incident.
- Refuser de téléverser les fichiers d’incident.
- Choisir définitivement de ne pas téléverser les fichiers d’incident.

Si l’utilisateur téléverse les fichiers, ces derniers sont compressés dans un fichier chiffré utilisant une clé RSA 2048 bits et envoyé à Tableau afin qu’un ingénieur puisse analyser et identifier les problèmes à l’origine de l’incident.

Voici le contenu du package chiffré :

- Fichiers de vidage sur incident (.dmp)
- Fichiers journaux d’erreurs liés à l’incident (.log)
- Fichiers manifestes liés à l’incident (.manifest)

Si votre entreprise est soumise à des réglementations sur la confidentialité des données, vous pouvez désactiver l’affichage de cette invite en modifiant le registre (Windows) ou en exécutant un script (Mac) sur chaque ordinateur de bureau pour empêcher les utilisateurs de téléverser les fichiers de vidage après incident et les fichiers journaux.

### Windows

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`)
3. Définissez la clé de registre `CrashReportUpload` sur `2`.
    
    Emplacement de la clé de registre : `HKEY_CURRENT_USER\Software\Tableau\_<version>_\Prompts`

### Mac

Exécutez la commande suivante à partir de l’invite de commande du terminal :

`defaults write com.tableau-<TABLEAU VERSION>.plist Prompts.CrashReportUpload -string 2`

Par exemple, dans Tableau Desktop 2019.1, utilisez cette commande :

`defaults write com.tableau.Tableau-2019.1.plist Prompts.CrashReportUpload -string 2`

Pour Tableau Prep Builder sur Windows, vous pouvez désactiver l’option de génération de rapports d’erreur pendant l’installation en décochant la case Activer la génération de rapports d’erreur dans la boîte de dialogue Personnaliser ou depuis la ligne de commande en incluant la propriété `CRASHDUMP="0"`.

Pour désactiver cette option après l’installation, ajoutez la ligne `maestro.enable_fault_reporting=false` à la section Propriétés de l’application du fichier de propriétés de l’application.

Ce fichier se trouve dans `C:\Program Files\Tableau\<Tableau Prep Builder version>\resources\app` .

## Désactiver les objets Page Web pour les tableaux de bord (Tableau Desktop uniquement)

Les objets Page Web affichent les URL cibles dans une section de votre tableau de bord. Lors de l’installation, consultez [Installer depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#installer_properties) pour désactiver l’affichage des URL dans ces objets. Après l’installation, complétez les étapes ci-dessous.

### Windows

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`)
3. Définissez la clé de registre `WebViewToggleWebZonesEnabled` sur `0`.
    
    Emplacement de la clé de registre : `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\_<version>_\Settings`

### Mac

Exécutez la commande suivante à partir de l’invite de commande du terminal.

`defaults write /Library/Preferences/com.tableau.Tableau-<version>.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

Par exemple, dans Tableau Desktop 2020.4, utilisez cette commande :

`defaults write /Library/Preferences/com.tableau.Tableau-2020.4.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

Pour réactiver les objets Page Web, exécutez la même commande mais spécifiez `-integer 1` au lieu de `-integer 0`.

## Désactiver les extensions de tableau de bord et de visualisation (Tableau Desktop uniquement)

Les extensions de tableau de bord et de visualisation étendent les fonctionnalités des tableaux de bord et les capacités visuelles natives de Tableau à l’aide d’applications Web créées par Tableau et des développeurs tiers.

Tableau prend en charge deux normes d’extensions : les extensions de confiance Tableau, qui s’exécutent sur les serveurs Web Tableau et qui sont vérifiées par Tableau avant d’être déployées, ou les extensions réseau, qui s’exécutent sur des serveurs Web tiers. Les extensions réseau prennent en charge des scénarios comme les situations où les extensions sont hébergées directement à l’intérieur de votre réseau local ou par un service tiers autre que Tableau à l’extérieur de votre réseau local, par exemple un service de production fourni par un développeur partenaire… Pour plus d’informations sur les extensions de tableau de bord et de visualisation, consultez [Utiliser les extensions de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#dashboard_extensions.htm) et [Ajouter des extensions de visualisation à votre feuille de calcul](https://help.tableau.com/current/pro/desktop/fr-ca/viz_extensions.htm). Pour plus d’informations sur les options de déploiement, consultez [Sécurité des extensions : meilleures pratiques de déploiement](https://help.tableau.com/current/server/fr-ca/security_extensions.htm).

Les extensions sont activées par défaut, ce qui permet l’utilisation des extensions de confiance Tableau et des extensions réseau sur Tableau Desktop. Les extensions de confiance Tableau s’exécutent automatiquement, tandis que les extensions réseau nécessitent l’autorisation de l’utilisateur avant d’être exécutées.

Si vous souhaitez désactiver les extensions lors de l’installation, définissez les propriétés suivantes. Pour plus d’informations, consultez [Installer depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#installer_properties).

- `DISABLEEXTENSIONS="1"` : désactive tous les types d’extension.
- `DISABLENETWORKEXTENSIONS` = « 1 » : désactive uniquement les extensions réseau.
- `DISABLESANDBOXEXTENSIONS` = « 1 » : désactive uniquement les extensions de bac à sable hébergées par Tableau
- `DISABLETABTRUSTEDEXTENSIONS` = « 1 » : désactive uniquement les extensions créées et hébergées par Tableau
- `DISABLE3PTRUSTEDEXTENSIONS` = « 1 » : désactive uniquement les extensions créées par des partenaires de confiance Tableau et hébergées par Tableau
    
    Ces configurations désactiveront l’utilisation d’extensions ou de types spécifiques d’extensions pour l’installation de Tableau Desktop. Les utilisateurs verront toujours les options de chargement des extensions de tableau de bord et de visualisation et auront accès à Tableau Exchange, mais Tableau Desktop bloquera l’exécution des extensions en fonction des configurations appliquées.

### Désactiver toutes les extensions après l’installation

Pour désactiver toutes les extensions après l’installation, modifiez le registre (Windows) ou exécutez un script (MacOS) sur chaque ordinateur de bureau en suivant les instructions ci-dessous.

#### Windows

1. En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.
2. Ouvrez l’éditeur de registre (`regedit.exe`)
3. Définissez la clé de registre `DisableExtensions` sur 1.
    
    Emplacement de la clé de registre : `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\DisableExtensions`

#### Mac

Exécutez la commande suivante à partir de l’invite de commande du terminal :

`defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableExtensions "1"`

Par exemple, dans Tableau Desktop 2019.4, utilisez cette commande :

`defaults write com.tableau.tableau-2019.4.plist Settings.Extensions.DisableExtensions "1"`

### Désactiver certains types d’extensions après l’installation

Depuis la version Tableau Desktop 2025.3, les administrateurs Desktop peuvent activer et désactiver certains types d’extensions après l’installation. Pour ce faire, modifiez le registre (Windows) ou exécutez un script (MacOS) sur chaque ordinateur de bureau en suivant les instructions ci-dessous.

#### Windows

En tant qu’administrateur de l’ordinateur sur lequel Tableau est installé, effectuez une sauvegarde du fichier de registre avant de lui apporter une quelconque modification.

Ouvrez l’éditeur de registre (regedit.exe)

Mettez à jour les clés de registre correspondant à chaque type d’extension que vous souhaitez désactiver avec la valeur « 1 » :

- `DISABLENETWORKEXTENSIONS` = « 1 » : désactive uniquement les extensions réseau.
- `DISABLESANDBOXEXTENSIONS` = « 1 » : désactive uniquement les extensions de bac à sable hébergées par Tableau
- `DISABLETABTRUSTEDEXTENSIONS`  = « 1 » : désactive uniquement les extensions créées et hébergées par Tableau
- `DISABLE3PTRUSTEDEXTENSIONS`  = « 1 » : désactive uniquement les extensions créées par des partenaires de confiance Tableau et hébergées par Tableau

Emplacement de la clé de registre : `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\`

#### Mac

Exécutez l’une des commandes suivantes à partir de l’invite de commande du Terminal :

- Pour désactiver uniquement les extensions réseau :
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableNetworkExtensions` « 1 »
- Pour désactiver uniquement les extensions de bac à sable hébergées par Tableau :
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableSandboxExtensions` « 1 »
- Pour désactiver uniquement les extensions créées et hébergées par Tableau :
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableTabTrustedExtensions` « 1 »
- Pour désactiver uniquement les extensions créées par des partenaires de confiance Tableau et hébergées par Tableau :
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.Disable3PTrustedExtensions` « 1 »

Par exemple, pour désactiver l’utilisation d’extensions réseau uniquement dans un Tableau Desktop 2025.3 sur Mac, utilisez cette commande :

`defaults write com.tableau.tableau-2025.3.plist Settings.Extensions.DisableNetworkExtensions` « 1 »

## Modifier l’emplacement du dossier de journalisation

Pour modifier l’emplacement par défaut du dossier de fichiers journaux sur Tableau Desktop, consultez l’article de la base de connaissances [Modification de l’emplacement du dossier de fichiers journaux sur Tableau Desktop](https://help.salesforce.com/s/articleView?id=005166930&type=1).