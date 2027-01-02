---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a20824eabaef9c7b593cd0365685782b35679aa7d79a794b4bfc3d74d3e4b9d0
title: Afficher les données sous-jacentes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/inspectdata_viewdata.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/inspectdata_viewdata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08e8551d95b6402b7b3cfccb7086e8f387b400af5ede484a573bddd8e06c52e5
description: Use the View Data window to see the underlying data behind marks and views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Afficher les données sous-jacentes

Lorsque vous observez une visualisation Tableau, vous demandez-vous quelles données composent chaque repère, ou même la visualisation entière ?Une visualisation standard est essentiellement constituée de mesures agrégées qui sont basées sur la structure des dimensions de la vue.Chaque repère que vous voyez dans une visualisation contient des données de colonne et de ligne sous-jacentes.La fenêtre Afficher les données affiche ces données sous forme tabulaire, limitée à la sélection actuelle ou à la vue actuelle.

Si vous disposez des autorisations requises, vous pouvez afficher les données sous-jacentes dans une feuille de calcul, dans les feuilles d’un tableau de bord ou dans le volet Source de données.Dans la feuille de calcul, vous pouvez [personnaliser](#CustomizeView) la fenêtre Afficher les données et [télécharger](#DownloadAll) cette vue personnalisée au format CSV.

**Remarque** : les résultats de tri personnalisé ne sont pas inclus dans les données téléchargées.

Par défaut, la fenêtre Afficher les données affiche jusqu’à 10 000 lignes de données dans Tableau Desktop et jusqu’à 200 lignes de données dans Tableau Cloud et Tableau Server.

**Remarque** : il se peut que les colonnes s’affichent différemment dans la fenêtre Afficher les données, et que l’ordre des colonnes soit différent en cas d’exportation au format CSV.Dans Tableau version 2022.1 et versions ultérieures, vous pouvez personnaliser manuellement l’ordre des colonnes avant d’exporter les données.  
  
Ce changement apporté au mode de gestion de l’ordre des colonnes dans la fenêtre des données de la vue est nécessaire pour prendre en charge les relations et les tables logiques.Si vous utilisez des scripts qui dépendent d’un ordre de colonnes personnalisé, nous vous recommandons d’utiliser l’API Extensions Tableau pour les données de la vue quand vous téléchargez des données sous-jacentes au format CSV.

## Où ouvrir la fenêtre Afficher les données

Les données que vous voyez dans la fenêtre Afficher les données varient en fonction du contexte dans lequel vous l’ouvrez.

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 280px;"></colgroup><thead><tr><th>Contexte</th><th>Portée</th><th>Modalités</th></tr></thead><tbody><tr><td><p><b>Feuille de calcul&nbsp;: Repère(s) sélectionné(s)</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Dans une feuille de calcul, la sélection d’un ou de plusieurs repères, puis de l’option Afficher les données dans le menu d’infobulle affiche les données sous-jacentes limitées au repère individuel ou à un groupe de repères.</p><p><b>Remarque</b> : vous devez sélectionner l’option <span class="uicontrol">Inclure les boutons de commande</span> pour que les infobulles du bouton Afficher les données soient disponibles.</p><p>Cette vue peut être personnalisée et téléchargée.</p></td><td><p>Sélectionnez un ou plusieurs repères dans la vue, puis sélectionnez <span class="uicontrol">Afficher les données</span> dans le menu de l’infobulle.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_commandbutton.png" alt="Un repère est sélectionné sur une visualisation, ouvrant un menu.L’icône pour Afficher les données (une table) est mise en surbrillance."></p></td></tr><tr><td><p><b>Volet Source de données&nbsp;: Par table</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Dans le volet Source de données, vous pouvez ouvrir Afficher les données pour chaque table répertoriée dans la source de données (volet de gauche).</p><p>Vous pouvez déplacer et trier des colonnes dans cette vue, mais vous ne pouvez pas télécharger les données.</p></td><td><p>Sélectionnez Afficher les données en regard d’une table dans la partie gauche du volet Source de données.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_datasource.png" alt="«&nbsp;Book&nbsp;» est sélectionné, l’icône Afficher les données (une table) est mise en surbrillance."></p><p>Vous pouvez également afficher la fenêtre Afficher les données pour SQL personnalisé en cliquant sur <span class="uicontrol">Afficher l’aperçu des résultats</span> dans la boîte de dialogue SQL personnalisé.</p></td></tr><tr><td><p><b>Feuille de calcul&nbsp;: bouton Télécharger dans la barre d’outils</b></p><p>Tableau Cloud et Tableau Server</p></td><td><p>Dans une feuille de calcul (mode d’affichage ou d’édition), la sélection de Données dans le menu du bouton Télécharger affiche toutes les données sous-jacentes utilisées dans une visualisation.</p><p>Dans un tableau de bord, les données sous-jacentes peuvent être affichées en fonction de la feuille de calcul sélectionnée.Sélectionnez une feuille dans le tableau de bord avant de cliquer sur le bouton Télécharger pour rendre l’option Données disponible.</p><p>Cette vue peut être personnalisée et téléchargée.</p></td><td><p>Dans le menu du bouton Télécharger, sélectionnez <span class="uicontrol">Données</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_open_web.png" alt="Un curseur sélectionne «&nbsp;Données&nbsp;» dans le menu déroulant Télécharger."></p></td></tr><tr><td><p><b>Feuille de calcul&nbsp;: volet Données</b></p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> seulement</p></td><td><p>Dans une feuille de calcul, la sélection de l’option Afficher les données en haut du volet Données affiche les données tabulaires pour chaque champ de la source de données, répertoriées par table.</p><p>Cette vue peut être personnalisée et téléchargée.</p></td><td><p>Dans le volet Données, cliquez sur le bouton Afficher les données à côté du champ de recherche.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_datapane_open.png" alt="L’icône Afficher les données (une table) à côté de la barre de recherche et de l’icône de filtre."></p></td></tr><tr><td><p><b>Feuille de calcul&nbsp;: menu Analyse</b></p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> seulement</p></td><td><p>Dans une feuille de calcul, la sélection de l’option Afficher les données dans le menu Analyse affiche toutes les données sous-jacentes utilisées dans une visualisation. La ou les tables correspondantes pour les mesures utilisées dans la visualisation sont répertoriés dans le volet Onglets.</p><p>Cette vue peut être personnalisée et téléchargée.</p></td><td><p>Dans le menu Analyse, sélectionnez <span class="uicontrol">Afficher les données</span>.</p><p>Dans les visualisations qui ne sont pas des tables de texte, vous pouvez également cliquer avec le bouton droit sur la vue, puis sélectionner <span class="uicontrol">Afficher les données</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_rtclk.png" alt="Dans le menu Analyse, l’option Afficher les données est mise en surbrillance."></p></td></tr><tr><td><b>Tableau de bord&nbsp;: menu Analyse</b><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> seulement</p></td><td><p>Dans un tableau de bord, si vous sélectionnez l’option Afficher les données dans le menu Analyse, toutes les données sous-jacentes utilisées dans la feuille actuellement sélectionnée s’affichent.Si aucune feuille n’est actuellement active, les données de la feuille par défaut s’affichent.La ou les tables correspondantes pour les mesures utilisées dans la visualisation sont répertoriés dans le volet Onglets.</p><p>Cette vue peut être personnalisée et téléchargée.</p></td><td><p>Dans le menu Analyse, sélectionnez <span class="uicontrol">Afficher les données</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_dashboard.png" alt="Boîte de dialogue Afficher les données superposée sur un tableau de bord, la feuille sélectionnée correspond aux données affichées dans la boîte de dialogue"></p><p>Notez la bordure plus foncée autour de la feuille <b>Détails de la commande</b>, indiquant qu’elle a été sélectionnée dans le tableau de bord, et la boîte de dialogue Afficher les données l’affiche aussi dans <b>Détails de la commande</b>.</p></td></tr></tbody></table>

## Ouvrir Afficher les données dans une feuille de calcul

Lorsque vous ouvrez Afficher les données dans une feuille de calcul, vous pouvez personnaliser l’affichage de la fenêtre Afficher les données et télécharger cette vue personnalisée.

La fenêtre Afficher les données affiche plusieurs onglets sur le côté gauche de la fenêtre.Le nombre d’onglets et leurs types varient en fonction de la portée actuelle.

- L’onglet Résumé affiche les dimensions définissant la vue ainsi que la ou les mesures agrégées qui composent le repère.  
    Lorsque plusieurs champs de date continus sont utilisés dans une vue, les lignes des valeurs de champ ne sont pas fusionnées dans les données résumées.Ce comportement s’applique aux dimensions continues en général, mais se produira le plus souvent avec les champs de date.
- Un onglet pour chaque table contenant une mesure dans la vue, affichant tous les champs de cette table.L’onglet Données complètes s’affiche pour les sources de données à table unique.  
    Pour afficher tous les champs, sélectionnez (Tous) sous Afficher les champs.Si l’option (Tout) est cochée, chaque onglet affichera également toutes les dimensions qui définissent la vue, quelle que soit la table d’où elles proviennent.
- Les noms de champs sont affichés sous forme d’en-têtes de colonne.Survolez près du haut d’une colonne pour afficher le menu déroulant et le bouton Trier.Vous pouvez également cliquer n’importe où dans un en-tête de colonne pour afficher son menu déroulant.
- Certains calculs utilisés dans la vue peuvent également s’afficher dans des onglets :
    - Calculs qui n’appartiennent pas à une table dans le volet Données, par exemple les calculs agrégés ou les calculs qui couvrent plusieurs tables.
    - Calculs LOD (`FIXED` ou `INCLUDE` uniquement), même s’ils résident dans une table du volet Données.Les calculs LOD ad hoc n’apparaissent dans Afficher les données.
    - Tous les champs pertinents utilisés dans le calcul seront affichés, quelle que soit leur table d’origine, ainsi que la valeur du calcul lui-même.

### Ouvrir l’option Afficher les données dans une visualisation pour un ou plusieurs repères

Cliquez sur un repère pour afficher son infobulle.Dans le menu Infobulle, cliquez sur l’icône Afficher les données ![L’icône Afficher les données (une illustration simplifiée d’une table).](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_icon_solo.png).Vous pouvez également sélectionner plusieurs repères simultanément, puis cliquer sur Afficher les données dans le menu de l’infobulle pour afficher les résultats combinés Afficher les données.

![Un repère est sélectionné sur une visualisation, ouvrant un menu.L’icône pour Afficher les données (une table) est mise en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_commandbutton.png)

**Remarque** : l’option Inclure les boutons de commande doit être sélectionnée pour les infobulles de la visualisation pour que le bouton Afficher les données soit disponible.

### Ouvrir l’option Afficher les données pour toute la vue

#### Tableau Cloud et Tableau Server

Pour voir les données sous-jacentes de la vue entière, en mode de visualisation ou d’édition, cliquez sur le bouton Télécharger dans la barre d’outils, puis sélectionnez Données.Assurez-vous qu’aucun repère n’est sélectionné dans la vue, sinon les données seront limitées à votre sélection.

Dans un tableau de bord, les données sous-jacentes peuvent être affichées en fonction de la feuille de calcul sélectionnée.Sélectionnez une feuille dans le tableau de bord avant de cliquer sur le bouton Télécharger pour rendre l’option Données disponible.

![Un curseur sélectionne « Données » dans le menu déroulant Télécharger.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_open_web.png)

#### Tableau Desktop

Si vous souhaitez voir les données sous-jacentes pour l’ensemble de la vue, dans le menu Analyse, sélectionnez Afficher les données.La fenêtre Afficher les données présente des résultats à ceux de l’affichage des données pour un repère. Par contre, elle affiche toutes les données utilisées dans la vue.

### Ouvrir l’option Afficher les données pour le volet Données

Pour afficher les données sous-jacentes de tous les champs de la source de données, répertoriées par table, cliquez sur l’icône Afficher les données ![L’icône Afficher les données (une illustration simplifiée d’une table).](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_icon_solo.png) en haut du volet Données, à côté du champ de recherche.

![L’icône Afficher les données (une table) à côté de la barre de recherche et de l’icône de filtre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_datapane_open.png)

Vous pouvez ouvrir le volet Afficher les données pour les données dans Tableau Desktop uniquement.

## Ouvrir l’option Afficher les données dans le volet Source de données

La fenêtre Afficher les données peut être ouverte pour chaque table de la source de données.L’affichage des données de la source de données avant ou pendant l’analyse peut vous donner une idée de la portée de chaque table, de ses champs et de leurs valeurs, ainsi que des impressions générales sur les données.

Lorsque vous ouvrez Afficher les données dans le volet Source de données, vous pouvez déplacer et trier les colonnes de champ dans la fenêtre Afficher les données, mais vous ne pouvez pas télécharger les données.

Dans le volet Source de données, survolez une table ou une feuille dans le volet gauche pour afficher l’icône Afficher les données ![L’icône Afficher les données (une illustration simplifiée d’une table).](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_icon_solo.png), puis cliquez sur l’icône.

![« Book » est sélectionné, l’icône Afficher les données (une table) est mise en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_datasource.png)

La fenêtre Afficher les données affiche les données de cette table.

## Personnaliser la fenêtre Afficher les données

Toutes les options de personnalisation sont disponibles lorsque vous ouvrez Afficher les données dans une feuille de calcul et sont utilisées pour les données téléchargées.

Les personnalisations que vous effectuez sont conservées jusqu’à ce que vous fermiez la fenêtre Afficher les données.La fermeture de la fenêtre Afficher les données annule toutes les personnalisations.

**Remarque** : pour le volet Source de données, le tri et le déplacement des champs sont les seules options disponibles pour Afficher les données.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><thead><tr><th>Option</th><th>Modalités</th><th>Où</th></tr></thead><tbody><tr><td><p><b>Afficher ou masquer des colonnes de champ</b></p></td><td><p>Cliquez sur <span class="uicontrol">Afficher les champs</span> et cochez ou décochez un nom de champ.Pour afficher tous les champs, sélectionnez <span class="uicontrol">(Tous)</span>.</p><p>Les champs sont ajoutés à droite des champs actuellement affichés.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_showfields.png" alt="Le bouton Afficher les champs est sélectionné et les valeurs sont répertoriées.Certains champs sont cochés."></p></td></tr><tr><td><p><b>Déplacer des colonnes de champ</b></p></td><td><p>Sélectionnez une ou plusieurs colonnes de champ, puis cliquez sur les flèches droite ou gauche en haut de la fenêtre.Ou, sélectionnez le menu déroulant et cliquez sur <span class="uicontrol">Déplacer vers la droite</span> et <span class="uicontrol">Déplacer vers la gauche</span>.</p><p class="note"><b>Astuce</b> : pour regrouper des colonnes non adjacentes, appuyez sur Ctrl tout en sélectionnant les colonnes, puis déplacez les colonnes sélectionnées vers la gauche ou la droite.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_move.png" alt="Une colonne de table est sélectionnée.Une flèche de menu déroulant est mise en surbrillance et les icônes permettant de déplacer les colonnes sont mises en surbrillance.Il y a également un menu texte avec des options pour déplacer les colonnes."></p></td></tr><tr><td><p><b>Supprimer des colonnes de champ</b></p></td><td><p>Sélectionnez une colonne de champ puis sélectionnez <span class="uicontrol">Supprimer</span> dans le menu déroulant.Ou, cliquez sur <span class="uicontrol">Afficher les champs</span> et décochez le champ pour supprimer sa colonne.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_remove.png" alt="Une colonne est sélectionnée et le menu déroulant est mis en surbrillance.L’option Supprimer est mise en surbrillance."></p></td></tr><tr><td><p><b>Trier des données</b></p></td><td><p>Survolez près du haut d’une colonne pour afficher le bouton Trier.Cliquez sur le bouton Trier pour modifier le tri.</p><p>Si vous le souhaitez, cliquez sur le menu déroulant et sélectionnez <span class="uicontrol">Trier par ordre croissant</span> ou <span class="uicontrol">Trier par ordre décroissant</span></p><p class="note"><b>Remarque</b>&nbsp;: les résultats de tri personnalisé ne sont pas inclus dans les données téléchargées.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_sort.png" alt="Une table comportant des données d’auteur est affiché.En haut de la colonne «&nbsp;Author Birthday&nbsp;», l’icône de tri est mise en surbrillance."></p></td></tr><tr><td><p><b>Modifier le nombre maximum de lignes affichées</b></p></td><td><p>Par défaut, la fenêtre Afficher les données affiche jusqu’aux 10&nbsp;000&nbsp;premières lignes de données dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> et jusqu’aux 200&nbsp;premières lignes de données dans Tableau Cloud et Tableau Server.</p><p>Vous pouvez augmenter ou diminuer le nombre maximal de lignes affichées dans la fenêtre Afficher les données.Ce paramètre n’a aucun effet sur le nombre de lignes exportées lorsque vous cliquez sur le bouton <span class="uicontrol">Télécharger</span>.</p><p>Cliquez dans le champ du nombre de lignes pour le modifier.Cliquez sur le bouton fléché ou appuyez sur Entrée sur votre clavier pour appliquer la modification.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_numrows.png" alt="Le champ permettant de modifier le nombre maximal de lignes affiche une valeur de 12&nbsp;000."></p></td></tr><tr><td><p><b>Afficher les alias</b></p></td><td><p>Cliquez sur le bouton <span class="uicontrol">Paramètres</span> pour afficher ou masquer les alias de tous les noms de champ.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/viewdata_aliases.png" alt="Un curseur survole une icône d’engrenage de paramètres.L’option Afficher les alias est cochée."></p></td></tr></tbody></table>

## Télécharger des données à partir de la fenêtre Afficher les données

Pour exporter toutes les données de l’onglet sélectionné, cliquez sur le bouton Télécharger en haut à droite de la fenêtre.

Les données sont exportées vers un fichier CSV en utilisant la configuration actuelle comme fenêtre Afficher les données et ne sont pas limitées au nombre de lignes actuellement affichées dans la fenêtre Afficher les données.

Les valeurs null sont téléchargées sous forme de chaînes vides.Les résultats du tri personnalisé ne sont pas inclus dans les données téléchargées.

![L’option d’affichage des données de la librairie est affichée.Le bouton Télécharger est mis en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_download_all.png)

> [!TIP]
> 
> **Conseil** : si vous êtes un auteur de classeur et que vous souhaitez empêcher votre public de copier ou de télécharger les données sous-jacentes, envisagez de [désactiver les boutons de commande dans les infobulles](https://help.tableau.com/current/pro/desktop/fr-fr/view_parts.htm#disable-tooltip-commands) ou de refuser les [autorisations](https://help.tableau.com/current/server/fr-fr/permissions.htm#capabilities) de téléchargement des données résumées ou complètes pour les classeurs.

### Configurer les paramètres de téléchargement

Si vous avez besoin de configurer les paramètres dans les données téléchargées, cliquez sur l’icône d’engrenage à côté du bouton de téléchargement.Dans le menu déroulant, vous pouvez choisir d’afficher ou non les alias, et indiquer quel doit le séparateur de liste ainsi que le codage à utiliser.

![Le menu des paramètres de téléchargement avec des sections pour les alias, les séparateurs de liste et le codage](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdata_download_settings.png)

**Alias**

Si vous cochez la case Afficher les alias, les valeurs seront téléchargées à partir de la visualisation plutôt que des données sous-jacentes.Si vous décochez cette option, les valeurs des données d’origine seront conservées et les résultats pourront différer de ce qui apparaît dans la visualisation.

Pour plus d’informations, consultez [Créer des alias pour renommer des membres de la vue](https://help.tableau.com/current/public/desktop/fr-fr/datafields_fieldproperties_aliases_ex1editing.htm).

**Séparateur de liste pour les téléchargements**

Le séparateur de liste, également appelé délimiteur, sépare les valeurs appartenant à différents champs.Si les données contiennent le caractère séparateur de liste, cette chaîne est placée entre guillemets.Par exemple,

TH143, "Elephant House, The", nonfiction, Palimpsest Printing, "Spanogle, John W.", hardcover

Les options de séparateurs de liste pour le téléchargement incluent la virgule (`,`), le point-virgule (`;`), l’espace (), la tabulation (`⇥`) et la barre verticale ou « pipe »(`|`).

Le séparateur de liste par défaut dépend des paramètres régionaux et des paramètres de l’ordinateur.Bien que les virgules soient les plus courantes, certains systèmes d’exploitation utilisent la touche tab comme séparateur de liste par défaut.Et en allemand, par exemple, comme les virgules sont utilisées comme séparateur décimal, le téléchargement utilise un point-virgule comme séparateur de liste.

Pour plus d’informations sur les paramètres linguistiques et régionaux, consultez les ressources ci-dessous :

- Tableau Desktop: [Langue et paramètres régionaux](https://help.tableau.com/current/pro/desktop/fr-fr/workbook_language.htm#set-a-locale)
- Tableau Cloud : [Modifier les paramètres de langue et locaux](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm#change-language-and-locale)
- Tableau Server : [Langue et paramètres locaux](https://help.tableau.com/current/server/fr-fr/lang_intro.htm)

**Codage**

Le codage Unicode définit la façon dont les caractères sont écrits dans le fichier.Tableau exporte vers UTF-8 et UTF-16LE (little endian).

### Copier des données à partir de la fenêtre Afficher les données

Vous pouvez copier des données partielles depuis la fenêtre Afficher les données afin de les utiliser dans une feuille de calcul ou un autre classeur Tableau (en réalité, partout où vous pouvez coller du texte).Les valeurs null sont copiées sous forme de chaînes vides.

- Sélectionnez les cellules qui vous intéressent et appuyez sur Ctrl+C (Windows) ou Commande+C (Mac), puis collez les données dans une feuille de calcul, un autre classeur Tableau ou une autre destination de votre choix.

**Remarque** : si vous souhaitez télécharger toutes les valeurs des données sous-jacentes, cliquez sur le bouton Télécharger.Si vous sélectionnez et copiez une colonne, seules les valeurs actuellement chargées dans la fenêtre Afficher les données sont copiées. Elles peuvent ne pas inclure toutes les valeurs dans les données sous-jacentes.

## Pourquoi ne puis-je pas voir l’icône Afficher les données ? 

Si vous êtes dans Tableau Desktop et que vous ne trouvez pas l’icône Afficher les données pour un repère, vérifiez que les infobulles et les boutons de commande du menu Infobulles sont activés.Plus précisément, les options Afficher les infobulles et Inclure les boutons de commande doivent être sélectionnées pour les infobulles de la visualisation pour que le bouton Afficher les données soit disponible dans une infobulle.Sinon,faites un clic droit sur un repère et sélectionnez Afficher les données dans le menu déroulant.Cette méthode fonctionne même lorsque les infobulles ou les boutons de commande ne sont pas activés.

Il existe plusieurs raisons pour lesquelles l’icône Afficher les données d’un repère peut ne pas s’afficher dans une visualisation publiée :

- Les infobulles ne sont pas activées.
- Les boutons de commande des infobulles ont été désactivés.
- Vous ne disposez peut-être pas des autorisations nécessaires pour afficher les données.