---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c818e2ccf9d469e2471f14155edb8c911f6715137e0c483b79d63589cf187a6
title: Mettre en forme les nombres et les valeurs Null
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23aa4ed0046c2197a5027e8928ccb8a13bd2b482d886e39265f61dc709d20235
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Mettre en forme les nombres et les valeurs Null

Vous pouvez spécifier le format des valeurs numériques qui s’affichent dans votre visualisation, notamment les mesures, les dimensions, les paramètres, les champs calculés et les étiquettes d’axe. Lorsque vous spécifiez un format de nombre, vous pouvez sélectionner un ensemble de formats standard, tels que nombre, devise, scientifique et pourcentage. Vous pouvez également définir un format de nombre personnalisé avec la possibilité d’inclure des caractères spéciaux.

Lorsqu’une mesure contient des valeurs Null, vous pouvez utiliser la mise en forme pour traiter différemment les valeurs Null, par exemple en remplaçant les valeurs Null par des zéros ou en les masquant.

## Pour Tableau Desktop

### Spécifier un format de nombre

1. Dans la vue, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur un nombre et sélectionnez Formater.
2. Dans le volet Formater, cliquez sur le menu déroulant Nombres.
3. Sélectionnez un format de nombre.
    
    Certains formats nécessitent des paramètres supplémentaires. Par exemple, si vous sélectionnez Scientifique, vous devez également spécifier le nombre de décimales.
    
    ![Volet de Mise en forme avec options permettant de sélectionner le nombre de décimales pour les nombres scientifiques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/numbers1.png)

Voici les formats et options connexes des nombres disponibles dans Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">FORMAT DE NOMBRE</td><td style="text-align: center;">OPTIONS DE FORMAT</td></tr><tr><td><b>Automatique&nbsp;:</b> le format est sélectionné automatiquement en fonction du format spécifié par la source de données ou des données du champ.</td><td>Aucun.</td></tr><tr><td><b>Nombre (standard)</b>&nbsp;: le format est basé sur les paramètres locaux sélectionnés.</td><td><b>Local</b>&nbsp;: le format de nombre varie suivant l’emplacement géographique sélectionné.</td></tr><tr><td><b>Nombre (personnalisé)</b>&nbsp;: le format est personnalisé en fonction de votre choix.</td><td><p><b>Décimales&nbsp;:</b> nombre de décimales à afficher.</p><p><b>Valeurs négatives</b>&nbsp;: spécifie comment les valeurs négatives sont affichées.</p><p><b>Unités&nbsp;:</b> les nombres s’affichent dans les unités spécifiées. Par exemple, si le nombre est 20&nbsp;000 et l’unité les milliers, le nombre s’affiche sous la forme «&nbsp;20&nbsp;K&nbsp;».</p><p><b>Préfixe/Suffixe</b>&nbsp;: caractères qui précèdent/suivent chaque nombre affiché.</p><p><b>Inclut les séparateurs de milliers&nbsp;</b>: indique si le nombre affiche des séparateurs de milliers (exemple&nbsp;: 100&nbsp;000 ou 100000).</p></td></tr><tr><td><b>Devise (standard)</b>&nbsp;: le format et le symbole de la devise sont basés sur les paramètres locaux sélectionnés.</td><td><b>Local</b>&nbsp;: le format de la devise est basé sur l’emplacement géographique sélectionné.</td></tr><tr><td><b>Devise (personnalisé)</b>&nbsp;: le format et le symbole de devise sont personnalisés en fonction de votre choix.</td><td><p><b>Décimales&nbsp;:</b> nombre de décimales à afficher.</p><p><b>Valeurs négatives</b>&nbsp;: spécifie comment les valeurs négatives sont affichées.</p><p><b>Unités&nbsp;:</b> les nombres s’affichent dans les unités spécifiées. Par exemple, si le nombre est 20&nbsp;000 et l’unité milliers, le nombre s’affiche sous la forme&nbsp;20&nbsp;K.</p><p><b>Préfixe/Suffixe</b>&nbsp;: caractères qui précèdent/suivent chaque nombre affiché.</p><p><b>Inclut les séparateurs de milliers&nbsp;</b>: indique si le nombre affiche des séparateurs de milliers (exemple&nbsp;: 100&nbsp;000 ou 100000).</p></td></tr><tr><td><b>Scientifique&nbsp;:</b> les nombres sont affichés en notation scientifique.</td><td><b>Décimales&nbsp;</b>: nombre de décimales à afficher.</td></tr><tr><td><b>Pourcentage&nbsp;:</b> les nombres s’affichent sous forme de pourcentage, avec le symbole pour cent. La valeur&nbsp;1 est interprétée comme 100% et 0 comme 0%</td><td><b>Décimales&nbsp;</b>: nombre de décimales à afficher.</td></tr><tr><td><b>Personnalisé&nbsp;:</b> le format est entièrement basé sur les options de format spécifiées.</td><td><b>Personnalisé&nbsp;:</b> saisissez le format à utiliser, incluant des caractères spéciaux (facultatif). Consultez «&nbsp;Définir un format de nombre personnalisé&nbsp;» dans cette rubrique pour en savoir plus.</td></tr></tbody></table>

### Adapte automatiquement les valeurs

Avec le jeton `[scale]`, vous pouvez mettre en forme des chaînes de nombres personnalisées pour mettre dynamiquement à l’échelle les valeurs et ajouter les suffixes du système d’unités (SI) appropriés en fonction de leur amplitude.

Ce jeton est idéal lorsqu’un seul champ couvre plusieurs amplitudes (par exemple des milliers et des millions), ce qui garantit que chaque valeur est affichée clairement dans un format lisible, évitant ainsi la nécessité d’utiliser une seule unité pour l’ensemble de la colonne.

Alors que les unités d’affichage (comme les milliers, les millions ou les milliards) appliquent une seule unité fixe à toutes les valeurs d’un champ, le jeton `[scale]` applique une mise à l’échelle dynamique par valeur individuelle.

- **Afficher les unités** : recommandé pour appliquer une même unité à tous les nombres.
- **Jeton `[scale]`** : recommandé pour la mise en forme adaptative au niveau des valeurs dans un seul champ.

#### Fonctionnement du jeton `[scale]`

L’application de `[scale]` à un format personnalisé déclenche le processus suivant :

- Tableau évalue chaque point de données individuellement.
- Les valeurs sont divisées par le multiple 1 000 approprié.
- Le suffixe du système d’unités (SI) correspondant est ajouté à la sortie.

#### Exemples de mise en forme de valeurs mises à l’échelle

Utilisation de 0.0`[scale]` :

- 12 devient 12.0
- 1,000 devient 1.0 k
- 1,500,000 devient 1.5 M
- 2,300,000,000 devient 2.3 G
- 0.004 devient 4.0m

#### Utiliser `[scale]` dans une chaîne de valeurs personnalisée

1. Cliquez avec le bouton droit de la souris (contrôle+clic sur un macOS) sur le nombre visé dans la vue et sélectionnez Formater.
2. Accédez au volet Format, ouvrez le menu déroulant Nombres et sélectionnez Personnalisé.
3. Insérez le jeton `[scale]` dans la zone de saisie Format (par exemple, `0.0[scale]`).

#### Remarques importantes sur les suffixes et les unités

- `[scale]` utilise les préfixes standards du système d’unités (SI), notamment `k`, `M`, `G`et `T` pour les grands nombres, et `m`, `µ`, et `n` pour les plus petits nombres.
- Les préfixes d’unités (SI) diffèrent des étiquettes d’unités d’affichage standards. Par exemple, 1 000 000 000 s’affiche en utilisant `G` (giga) plutôt que `B` (millions).
- Le jeton `[scale]` est saisi directement dans la chaîne de texte de formatage du nombre personnalisé.

### Définir un format de nombre personnalisé

Pour appliquer un format de nombre personnalisé dans votre visualisation :

1. Dans la vue, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur un nombre et sélectionnez Formater.
2. Dans le volet Formater, cliquez sur le menu déroulant Nombres et sélectionnez Personnalisé.
3. Dans le champ Formater, définissez vos préférences de formatage en utilisant la syntaxe suivante : `Positive number format;Negative number format;Zero values`.

Lors de la définition de votre code de format de nombre, gardez à l’esprit que :

- Vous pouvez spécifier le formatage pour jusqu’à trois types de nombres dans l’ordre suivant : nombres positifs, nombres négatifs et zéros.
- Chaque type de nombre doit être séparé par un point-virgule (;).
- Si vous spécifiez un seul type de nombre, le format de ce type est utilisé pour tous les nombres.
- Si vous spécifiez deux types de nombres, le format du premier type est appliqué aux nombres positifs et aux zéros, tandis que le format du second type est appliqué aux nombres négatifs.
- Si vous ignorez des types dans votre code de format de nombre, vous devez inclure un point-virgule (;) pour chacun des types manquants.

#### Exemples de formats de nombre personnalisés

Reportez-vous au tableau suivant pour obtenir des exemples de codes de format de nombre personnalisés couramment utilisés que vous pouvez utiliser dans votre visualisation.

La syntaxe a trois parties : `<positive number format>;<negative number format>;<zero format>` séparées par des points-virgules.

<table class="table--plain"><tbody><tr><td style="text-align: center;">CAS D’UTILISATION</td><td><p style="text-align: center;">SYNTAXE DU CODE NUMÉRIQUE</p></td><td style="text-align: center;">EXEMPLE DE SORTIE&nbsp;:</td></tr></tbody><tbody><tr><td>Afficher uniquement les valeurs positives</td><td><p>#,##; ;</p><p>(notez un espace après le 2ème et le 3ème point-virgule)</p></td><td>Valeurs positives&nbsp;: 1&nbsp;234<br>Valeurs négatives&nbsp;: (seul l’espace vide s’affiche)<br>Valeurs nulles&nbsp;: (seul l’espace vide s’affiche)</td></tr><tr><td>Afficher uniquement les valeurs négatives</td><td>;-#,##;</td><td>Valeurs positives&nbsp;: (rien ne s’affiche)<br>Valeurs négatives&nbsp;: -1&nbsp;234<br>Valeurs nulles&nbsp;: (rien ne s’affiche)</td></tr><tr><td>Afficher uniquement les valeurs nulles</td><td>;;0;</td><td>Valeurs positives&nbsp;: (rien ne s’affiche)<br>Valeurs négatives&nbsp;: (rien ne s’affiche)<br>Valeurs nulles&nbsp;: 0</td></tr><tr><td>Masquer les valeurs nulles</td><td>#,###;-#,###;;</td><td>Valeurs positives&nbsp;: 1&nbsp;234<br>Valeurs négatives&nbsp;: -1&nbsp;234<br>Valeurs nulles&nbsp;: (rien ne s’affiche)</td></tr><tr><td>Afficher les valeurs négatives entre parenthèses</td><td>#,###;(#,###);;</td><td>Valeurs positives&nbsp;: 1&nbsp;234<br>Valeurs négatives&nbsp;: (1&nbsp;234)<br>Valeurs nulles&nbsp;: (rien ne s’affiche)</td></tr><tr><td>Ajouter un préfixe de caractère à une valeur</td><td>$#,###.##;-$#,###.##;$0;</td><td>Valeurs positives&nbsp;: 1&nbsp;234,56&nbsp;$<br>Valeurs négatives&nbsp;: -&nbsp;1&nbsp;234,56&nbsp;$<br>Valeurs nulles&nbsp;: 0&nbsp;$</td></tr><tr><td>Ajouter un suffixe de caractère à une valeur</td><td>#%;-#%;0%;</td><td>Valeurs positives&nbsp;: 12&nbsp;%<br>Valeurs négatives&nbsp;: -34&nbsp;%<br>Valeurs nulles&nbsp;: 0&nbsp;%</td></tr><tr><td>Ajouter des descripteurs de texte</td><td>"$"#,#" Surplus";"$"-##" Pénurie"; "$"0;</td><td>Valeurs positives &nbsp;: 1&nbsp;234&nbsp;$ Excédent <br>Valeurs négatives&nbsp;: -1&nbsp;234&nbsp;$ Pénurie<br>Valeurs nulles&nbsp;: 0&nbsp;$</td></tr></tbody></table>

Il existe plusieurs façons de personnaliser votre format de nombre pour répondre à vos besoins. Pour plus de conseils et d’exemples de code, consultez [Revoir les instructions relatives à la personnalisation d’un format de nombre](https://support.microsoft.com/fr-ca/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) dans la base de connaissances Microsoft.

**Remarque :** il existe de légers écarts entre les options décrites par Microsoft et celles disponibles dans Tableau. Par exemple, les formats de nombre personnalisés qui alignent le texte dans les colonnes ne sont pas pertinents dans Tableau. En outre, les formats de nombre personnalisés pour le texte de code couleur ne sont pas applicables, car vous pouvez appliquer une couleur au texte à l’aide de la fiche Repères. (Pour en savoir plus sur l’application de couleurs, consultez [Contrôler l’apparence des repères dans la vue](https://help.tableau.com/current/pro/desktop/fr-ca/viewparts_marks_markproperties.htm).) Assurez-vous de n’utiliser que des formats de nombre personnalisés qui s’appliquent dans Tableau.

#### Inclure des caractères spéciaux dans un format de nombre personnalisé

L’un des avantages du formatage de nombre personnalisé est la possibilité d’inclure des caractères spéciaux ou des symboles. Les symboles peuvent faciliter la compréhension rapide des comparaisons entre les mesures et les calculs dans votre visualisation.

Par exemple, supposons que vous souhaitiez afficher une comparaison mensuelle des bénéfices de trois des produits les plus vendus de votre entreprise. Plutôt que d’utiliser l’étiquette standard pour montrer que le bénéfice de ces produits a changé d’étiquette de +5 %, -2 % et 0 % par rapport au mois dernier, vous pouvez définir le format de nombre personnalisé comme suit pour afficher ces modifications sous la forme ▲5 %,▼ 2 %, et ►0.

![Format de nombre personnalisé défini à l’aide de caractères spéciaux  ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/CustomNumberFormatCode.png)

### Définir le format de nombre par défaut pour un champ

Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données et sélectionnez Propriétés par défaut \> Format de nombre.

Dans la boîte de dialogue qui s’affiche, vous pouvez définir un format de nombre à utiliser lorsque vous ajoutez le champ à la vue. Le format de nombre par défaut est enregistré avec le classeur. Il est également exporté lorsque vous exportez les informations de connexion.

**Remarque :** la mise en forme des nombres à l’aide du volet Mettre en forme écrase toute autre mise en forme appliquée précédemment.

### Formater une mesure en tant que devise

La vue dans l’image suivante affiche le profit sur une période définie. Notez que les chiffres de profit sur l’axe vertical ne sont pas formatés en tant que devise.

![ ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/FormattingNumbersDates_InitialView.png)

**Pour formater les nombres en tant que devise :**

1. Cliquez avec le bouton droit de la souris sur l’axe Profit, puis sélectionnez **Formater**.
    
    ![ ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/FormattingNumbersDates_FormatAxis.png)
2. Dans l’onglet Axe dans le volet Formater, sous Échelle, sélectionnez la liste déroulante **Nombres**, puis sélectionnez l’une des options suivantes :
    
    **Devise (Standard)** pour ajouter un signe de dollar et deux décimales aux nombres.
    
    ![ ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Devise (personnalisé)** pour spécifier les éléments suivants : nombre de décimales, mode d’affichage des valeurs négatives, unités, choix d’inclure ou non un préfixe ou un suffixe, choix d’inclure ou non un caractère de séparation.

### Utiliser le paramètre local pour définir les formats de nombre

Par défaut, Tableau utilise les paramètres locaux et linguistiques de votre ordinateur pour formater les nombres. Mais vous pouvez définir explicitement un paramètre local différent dans le volet **Formater**.

Les étapes suivantes montrent comment définir la devise suisse allemande en utilisant la même vue que dans la section précédente.

1. Cliquez avec le bouton droit de la souris sur l’axe Profit, puis sélectionnez **Formater**.
2. Dans l’onglet Axe, sous Échelle, sélectionnez la liste déroulante **Nombres**, puis sélectionnez **Devise (standard)**.
3. Dans la liste déroulante **Paramètres locaux**, les éléments apparaissent dans un format **Langue (pays)**. Pour cet exemple, sélectionnez **Allemand (Suisse)**. La vue se met à jour pour afficher les chiffres de vente en francs suisses, mis en forme pour la langue allemande.

**Conseil :** vous pouvez modifier le paramètre de devise par défaut, de manière à ce que, chaque fois que vous déposez la mesure Profit sur une vue, elle utilise les paramètres souhaités. Dans le volet Mesures, faites un clic droit sur **Profit** (ou autre mesure monétaire) et sélectionnez **Propriétés par défaut** > **Format de nombre**. Formatez ensuite le champ comme indiqué ci-dessus.

### Mettre en forme les valeurs nulles

Lorsqu’une mesure contient des valeurs nulles, elles indiquent généralement zéro dans la vue. Toutefois, il arrive que cela modifie la vue; supprimez simplement toutes les valeurs nulles. Vous pouvez mettre en forme chaque mesure pour gérer toutes les valeurs nulles de manière unique.

**Pour mettre en forme des valeurs nulles pour un champ spécifique :**

1. Cliquez avec le bouton droit de la souris sur la vue contenant la valeur nuelle (touche Ctrl+clic sur un Mac) et choisissez Mettre en forme.
2. Accédez à l’onglet **Volet**
3. Dans la zone Valeurs spéciales, indiquez si vous souhaitez afficher la valeur nulle à l’aide d’un indicateur dans le coin inférieur droit de la vue, la tracer à une valeur par défaut (telle que zéro pour les champs numériques), masquer la valeur mais connecter la ligne ou masquer et coupez la ligne pour indiquer qu’une valeur nulle existe.
    
    ![Volet de mise en forme avec des options pour l’affichage des valeurs nulles.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/nullvalues3.png)
4. Si vous spécifiez du texte dans le champ **Texte**, il apparaît dans la vue pour une valeur nulle lorsque les étiquettes de repères sont activées. Consultez [Afficher, masquer et formater les étiquettes de repère](https://help.tableau.com/current/pro/desktop/fr-ca/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Remarque :** la zone Valeurs spéciales n’est pas disponible pour les dimensions ou les mesures discrètes.

## Pour Tableau Server ou Tableau Cloud

### Spécifier un format de nombre

Lorsque vous créez une vue sur le Web, vous pouvez spécifier le format de nombre pour un champ utilisé dans la vue.

1. En mode d’édition Web, cliquez avec le bouton droit de la souris sur une mesure dans la vue, puis sélectionnez **Mettre en forme le nombre**.
    
    ![Menu contextuel de mesure avec une option de mise en forme des nombres.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_numbers_web1.png)
2. Dans la boîte de dialogue qui s’affiche, sélectionnez un format de nombre.
    
    Certains formats fournissent des paramètres supplémentaires. Par exemple, si vous sélectionnez Devise, vous devez également préciser le nombre de décimales, les unités et également indiquer s’il faut inclure des séparateurs tels que des virgules.
    
    Dans cet exemple, les ventes sont mises en forme en tant que devise avec des décimales et des unités de milliers (k). Les chiffres des ventes dans la vue sont mis à jour avec ces paramètres. Les étiquettes et les infobulles sont également mises à jour.
    
    ![Un menu déroulant avec des options de mise en forme des nombres : automatique, nombre standard, nombre personnalisé, devise standard, devise personnalisée, pourcentage, scientifique ou personnalisée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_numbers_web2.png)
    
    Voici les formats et options connexes des nombres disponibles dans Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">FORMAT DE NOMBRE</td><td style="text-align: center;">OPTIONS DE FORMAT</td></tr></tbody><tbody><tr><td><b>Automatique&nbsp;:</b> le format est sélectionné automatiquement en fonction du format spécifié par la source de données ou des données du champ.</td><td>Aucun.</td></tr><tr><td><b>Nombre (personnalisé)</b>&nbsp;: le format est personnalisé en fonction de votre choix.</td><td><p><b>Décimales&nbsp;:</b> nombre de décimales à afficher.</p><p><b>Unités&nbsp;:</b> les nombres s’affichent dans les unités spécifiées. Par exemple, si le nombre est 20&nbsp;000 et l’unité milliers, le nombre s’affiche sous la forme&nbsp;20&nbsp;K.</p><p><b>Inclure des séparateurs&nbsp;:</b> indique si le nombre affiche des séparateurs de milliers (exemple&nbsp;: 100&nbsp;000 ou 100000).</p></td></tr><tr><td><b>Devise (personnalisé)</b>&nbsp;: le format et le symbole de devise sont personnalisés en fonction de votre choix.</td><td><p><b>Décimales&nbsp;:</b> nombre de décimales à afficher.</p><p><b>Unités&nbsp;:</b> les nombres s’affichent dans les unités spécifiées. Par exemple, si le nombre est 20&nbsp;000 et l’unité milliers, le nombre s’affiche sous la forme&nbsp;20&nbsp;K.</p><p><b>Inclure des séparateurs&nbsp;:</b> indique si le nombre affiche des séparateurs de milliers (exemple&nbsp;: 100&nbsp;000 ou 100000).</p></td></tr><tr><td><b>Pourcentage (personnalisé)</b>&nbsp;: les nombres s’affichent sous forme de pourcentage, avec le symbole pour cent. La valeur&nbsp;1 est interprétée comme 100% et 0 comme 0%</td><td><b>Décimales&nbsp;:</b> nombre de décimales à afficher.</td></tr><tr><td><b>Scientifique (personnalisé)</b>&nbsp;: les nombres sont affichés en notation scientifique.</td><td><b>Décimales&nbsp;:</b> nombre de décimales à afficher.</td></tr></tbody></table>