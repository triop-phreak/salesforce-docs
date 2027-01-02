---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82ef773d0f40cf2f495772e11ce60e730f4c2744f0d56aa5514c6ffaca2255ed
title: "Steg 6: Skapa en instrumentpanel som visar dina insikter"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 362459277cc17d39ec31b091c5a927c7e3be4085e65d398fb4ebb34f49ffc898
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 6: Skapa en instrumentpanel som visar dina insikter

Du har skapat fyra arbetsblad och de visar viktig information som din chef behöver få vetskap om.Nu behöver du ett sätt att visa de negativa vinstsiffrorna i Tennessee, North Carolina och Florida samt förklara några av anledningarna till att vinsterna är låga.

För att göra detta kan du använda instrumentpaneler för att visa flera arbetsblad samtidigt och – om du vill – få dem att interagera med varandra.

Relaterade resurser och videor finns i [Bygga instrumentpaneler i Tableau Desktop](https://www.tableau.com/sv-se/node/106947?playlist=509089).

## Konfigurera instrumentpanelen

Du vill betona att vissa objekt som säljs på vissa platser går dåligt.Vyn med stapeldiagram för vinst och kartvyn visar detta på ett tydligt sätt.

1. Klicka på knappen **Ny instrumentpanel**.
    
    ![Ikonen Ny instrumentpanel](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Build1.png)
2. I rutan **Instrumentpanel** till vänster visas kalkylarken du har skapat.Dra **Försäljning i söder** till den tomma instrumentpanelen.
3. Dra **vinstkarta** till din instrumentpanel och släpp den ovanför vyn Försäljning i söder.

Instrumentpanelen uppdateras enligt följande:

![En instrumentpanel med kalkylarken Vinstkarta och Försäljning i söder.](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Build2.png)

Nu kan du se båda vyerna samtidigt!

Stapeldiagrammet är dock lite hopklämt och det hjälper inte din chef att förstå dina data.

## Organisera instrumentpanelen

Det är inte lätt att se detaljerna för varje objekt under **Underkategori** från stapeldiagrammet Försäljning i söder.

Om du löser det här problemet får du mer utrymme att kommunicera den information du behöver.

1. På Försäljning i söder högerklickar du på ett värde under kolumnrubriken **Kategori** och avmarkerar **Visa rubrik**.
    
    ![En meny där Visa rubrik har valts](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Build3.png)
2. På Försäljning i söder högerklickar du på rubriken Orderdatum/Underkategori och markerar Dölj fältetiketter för kolumner.
    
    ![Menyn för fältetiketter för kolumner](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_build4.png)
    
    Nu har du dolt överflödiga kolumner från instrumentpanelen med bevarad datauppdelning.Det extra utrymmet gör det lättare att se data på instrumentpanelen, men vi kan göra saker ännu bättre.
3. Högerklicka på titeln **Vinstkarta** och välj **Dölj titel**.
    
    Titeln Vinstkarta är dold från instrumentpanelen, vilket frigör ytterligare utrymme.
4. Upprepa detta steg för vytiteln **Försäljning i söder**.
5. Varje gång du tog fram ett ark följde filtren med också.Därför visas dubbletter av filter.Välj det första filterkortet **Underkategori** till höger om vyn och klicka på ikonen **Ta bort**![Ikonen Ta bort från instrumentpanelen](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_build5.png) längst upp på kortet.
6. Upprepa detta steg för det andra filterkortet **Underkategori** och ett av filterkorten **År för orderdatum**.
7. Klicka på **Färgförklaringen för vinst** och dra den från höger till under Försäljning i söder.
8. Slutligen väljer du det återstående filtret **År för orderdatum**, klickar på dess listrutepil och väljer sedan **Flytande**.Flytta det till det vita utrymmet i kartvyn.I detta exempel är den placerad strax utanför östkusten, i Atlanten.

Prova att välja olika år i filtret År för orderdatum.Dina data filtreras snabbt så att delstatens resultat från år för år visas.Det är ju bra, men det går att göra det ännu lättare att jämföra.

10. Klicka på listrutepilen högst upp i filtret **År för orderdatum** och välj **Enskilt värde (reglage)**.

Vyn uppdateras till att se ut så här:

![En instrumentpanel med kalkylarken Vinstkarta och Försäljning i söder med färre kolumnrubriker och filter](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_build6.png)

Läs mer: Differentiera mellan flytande objekt och objekt som är sida vid sida på en instrumentpanel

Objekt på en instrumentpanel kan ställas in på antingen **Sida vid sida** eller **Flytande**.

Objekt som är sida vid sida storleksanpassas automatiskt till den zon du släpper dem i. Flytande objekt kan flyttas och storleksanpassas fritt av andra objekt på instrumentpanelen.Om du vill kan du till och med ha både flytande objekt och objekt som är sida vid sida på samma instrumentpanel.

**Mer om att arrangera instrumentpanelen** i Kunskapsbiblioteket (i övermenyn).

Nu ser din instrumentpanel riktigt bra ut!Nu kan du enkelt jämföra vinst och försäljning per år.Men det skiljer sig inte så mycket från ett par bilder i en presentation – och du använder Tableau!Vi ska göra instrumentpanelen mer engagerande.

Granska ditt arbete!Se hur ”Organisera instrumentpanelen” fungerar

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

## Lägga till interaktivitet

Skulle det inte vara bra om du kunde se vilka underkategorier som är lönsamma i specifika delstater?

1. Välj **Vinstkarta** i instrumentpanelen och klicka på ikonen **Använd som filter**![Ikonen Använd som filter](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_build7.png) i det övre högra hörnet.
2. Markera en delstat i den södra regionen på kartan.
    
    Stapeldiagrammet Försäljning i söder uppdateras automatiskt så att det endast visar försäljningen för underkategorin i den markerade delstaten.Du kan snabbt se vilka underkategorier som är lönsamma.
3. Klicka på ett annat område på kartan än de färgade södra delstaterna för att rensa markeringen.

Du vill även att användarna ska kunna se förändringar i vinst baserat på orderdatumet.

5. Välj filtret **År för orderdatum**, klicka på den tillhörande listrutepilen och välj **Tillämpa på arbetsblad** > **Alla som använder denna datakälla**.

Se delstaternas resultat år för år med din nya interaktiva instrumentpanel!

Granska ditt arbete!Se hur ”Lägga till interaktivitet” fungerar

Här filtrerar vi Försäljning i söder så att endast objekt som sålts i North Carolina visas och tittar sedan på vinsten år för år.

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

## Byt namn och fortsätt

Du visar instrumentpanelen för din chef och hon älskar den.Hon döpte den till ”Regional försäljning och vinst”, och du gör detsamma genom att dubbelklicka på fliken **Kontrollpanel 1** och skriva **Regional försäljning och vinst**.

Genom sina efterforskningar kommer din chef även fram till att beslutet att introducera maskiner på North Carolina-marknaden 2025 var en _dålig idé_.

Chefen är glad att hon kan använda sig av denna instrumentpanel, men hon vill även att du presenterar en tydlig handlingsplan för det större teamet.Hon ber dig att skapa en presentation med dina resultat.

Tur att du känner till berättelser i Tableau.

Fortsätt till [Steg 7: Skapa en berättelse att presentera](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-story.htm).