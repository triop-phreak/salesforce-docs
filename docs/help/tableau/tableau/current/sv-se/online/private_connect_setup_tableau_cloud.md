---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d0eb44b1381db751be4fa6429e050874668095e9aba195300d5ae682adb4a5f
title: "Konfigurera Utgående privat anslutning: Tableau Cloud"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c631d87a7965f3b411d8c5ad1d6dd59f6a26308925eae3b2ef77a0028dc7dc42
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Utgående privat anslutning: Tableau Cloud

Molnadministratörer skapar, redigerar och tar bort privata anslutningar i Tableau Cloud Manager (TCM). De tilldelar också privata anslutningar till platser och kan tillhandahålla anslutningsinformation till Creator-användare och de grupper som stöder dem.

## Förutsättningar

- **AWS-slutpunktstjänsten och den AWS-värdbaserade dataleverantören har konfigurerats.** Mer information om hur du konfigurerar AWS och den AWS-värdbaserade dataleverantören finns i avsnitten under [Konfigurera Utgående privat anslutning: AWS](https://help.tableau.com/current/online/sv-se/private_connect_setup_aws.htm).
- **Du är molnadministratör** och kan använda Tableau Cloud Manager (TCM).
- **Fliken Privat anslutning visas i TCM-inställningarna.** Fliken Privat anslutning visas när du har Tableau Cloud med en Enterprise- eller Tableau+-licens och du har minst en tilläggslicens för slutpunkt med privat anslutning.
- **TCM visar tillgänglig kapacitet för privata anslutningar.** Ovanför tabellen med privata anslutningar visas kapaciteten som X/Y, där X är det aktuella antalet privata anslutningar och Y är det maximala antalet. Om det inte finns kapacitet för fler anslutningar kan du ta bort en privat anslutning eller prata med din Tableau-kontoansvariga om att skaffa mer kapacitet.
- **Du känner till namnet på AWS-slutpunktstjänsten.** Slutpunktstjänstens namn börjar med ”com.amazonaws.vpce” och ser ut ungefär så här: `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. Du kanske kan hämta slutpunktstjänstens namn på egen hand, eller så kan du behöva förlita dig på att en tredje part hämtar det åt dig. Det beror på dataleverantören. Mer information finns i avsnitten under [Konfigurera Utgående privat anslutning: AWS](https://help.tableau.com/current/online/sv-se/private_connect_setup_aws.htm).
- **Du är medveten om ersättningar eller krav kring anslutning till en anpassad adress.** Mer information finns i avsnitten under [Konfigurera Utgående privat anslutning: AWS](https://help.tableau.com/current/online/sv-se/private_connect_setup_aws.htm).

### Skapa en privat anslutning

1. Logga in på Tableau Cloud Manager (TCM).
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.
4. Välj Skapa.

I dialogrutan Skapa privat anslutning:

1. Ange ett Namn. Molnadministratörer och platsadministratörer kan se namnet på den privata anslutningen. Namnet har ingen inverkan på den privata anslutningens funktion, men kan hjälpa administratörer att skilja den privata anslutningen från andra.
2. Du kan också ange en Beskrivning. Molnadministratörer och platsadministratörer kan se beskrivningen av den privata anslutningen. Den har ingen inverkan på den privata anslutningens funktion, men kan hjälpa administratörer att skilja den privata anslutningen från andra.
3. Välj en Region. Välj region för Tableau Cloud-platsen. Regionen matchar även det IAM ARN som tillåts som huvudnamn för AWS-slutpunktstjänsten. För privata anslutningar till Athena, Heroku Postgres eller Teradata Vantage Cloud måste Tableau Cloud-platsen och den AWS-baserade dataleverantören finnas i samma AWS-region. Du hittar en tabell med Tableau Cloud-datacenter och associerade regioner i [IP-adresser för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Ange Slutpunkttjänstens namn från AWS. Slutpunktstjänstens namn börjar med ”com.amazonaws.vpce”.
5. Om det krävs eller tillåts av slutpunktstjänsten anger du Anpassad adress för slutpunktstjänsten. Gruppen som administrerar AWS-slutpunktstjänsten kan hjälpa till att avgöra om du behöver eller har möjlighet att ange en anpassad adress i det här fältet.
6. Välj Skapa för att skapa den privata anslutningen.

![Dialogrutan Skapa privat anslutning](/tableau/current/sv-se/online/sv-se/Img/private_connect_create_private_connection.png)

Den nya privata anslutningen läggs till i tabellen med privata anslutningar och börjar med tillståndet Allocating.

## Status för privata anslutningar

Välj Synkronisera i menyn Åtgärder (...) för den privata anslutningen för att söka efter uppdateringar av den privata anslutningens status.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Status</strong></td><td><strong>Beskrivning</strong></td><td><strong>Nästa steg</strong></td></tr><tr><td>Allocating</td><td>Den privata anslutningen håller på att provisioneras. Det här är ett väntande tillstånd som övergår till antingen en lyckad eller misslyckad status.</td><td>Välj <span class="uicontrol">Synkronisera</span> i menyn <span class="uicontrol">Åtgärder</span> (...) för att söka efter uppdateringar med några minuters mellanrum tills statusen ändras. Om statusen aldrig ändras från Allocating ska du kontrollera att Tableau Cloud-platsen och slutpunktstjänsten finns i samma AWS-område.</td></tr><tr><td>PendingAcceptance</td><td>Provisioneringen väntar eftersom den privata anslutningen måste godkännas av slutpunktstjänsten i AWS.</td><td>Godkänn anslutningen i AWS. Du kan även konfigurera slutpunktstjänsten i AWS så att den inte kräver godkännande.</td></tr><tr><td>RejectedRemotely</td><td>Den privata anslutningen avvisades av slutpunktstjänsten i AWS. Det här är ett feltillstånd.</td><td>Kontrollera att slutpunktstjänsten är konfigurerad att tillåta anslutningar från Tableau Cloud. Verifiera att IAM ARN är ett tillåtet huvudnamn på AWS-slutpunktstjänsten.</td></tr><tr><td>Ready</td><td>Provisioneringen är slutförd och den privata anslutningen kan tilldelas till platser.</td><td>Välj <span class="uicontrol">Tilldela till platser</span> i menyn <span class="uicontrol">Åtgärder</span> (...) för att tilldela den privata anslutningen till platser. När en privat anslutning har tilldelats till en plats kan platsadministratörer se den på fliken <span class="uicontrol">Privat anslutning</span> i platsinställningarna och Creator-användare kan använda den för att skapa innehåll.</td></tr><tr><td>Inactive</td><td>Den privata anslutningen är konfigurerad men inaktiv. Privata anslutningar tas bort efter 30 dagar med statusen Inactive.</td><td>Ta bort den privata anslutningen om den inte används eller åtgärda orsaken till att den har statusen Inactive.</td></tr></tbody></table>

![En molnadministratörstabell över privata anslutningar](/tableau/current/sv-se/online/sv-se/Img/private_connect_cloud_admin_private_connection_table.png)

## Tilldela en privat anslutning till platser

En privat anslutning kan tilldelas till platser när dess status är Ready. När en privat anslutning har tilldelats till en plats kan platsadministratörer se den på fliken Privat anslutning i platsinställningarna och Creator-användare kan använda den för att skapa arbetsböcker och datakällor. Datatrafik som använder en privat anslutning passerar aldrig det offentliga internet.

Så här tilldelar du en privat anslutning till platser:

1. Lokalisera den privata anslutningen i listan över privata anslutningar.
2. Välj Tilldela till platser i menyn Åtgärder (...).
3. Markera eller avmarkera platser för att ändra tilldelningen av den privata anslutningen. Du kan söka efter platser med hjälp av sökfältet eller markera kryssrutan i tabellrubriken för att markera eller avmarkera alla platser. Siffran på knappen Spara tilldelning anger det totala antalet platser som den privata anslutningen kommer att tilldelas till.
4. Välj Spara tilldelning.

## Redigera beskrivningen av en privat anslutning

Så här redigerar du beskrivningen av en privat anslutning:

1. Lokalisera den privata anslutningen i listan över privata anslutningar.
2. Välj Redigera beskrivning i menyn Åtgärder (...).
3. Redigera beskrivningen.
4. Välj Spara.

Beskrivningen har ingen inverkan på den privata anslutningens funktion, men kan hjälpa administratörer att skilja den privata anslutningen från andra.

## Ta bort en privat anslutning

Så här tar du bort en privat anslutning:

1. Lokalisera den privata anslutningen i listan över privata anslutningar.
2. Välj Ta bort i menyn Åtgärder (...).
3. Välj Ta bort i dialogrutan **Ta bort privat anslutning**.

Du kan inte ångra en borttagning. När den privata anslutningen har tagits bort kommer arbetsböcker och datakällor som använder den privata anslutningen sluta fungera. Eftersom varje privat anslutning tilldelas en unik anslutningsadress när den skapas kommer inte trasiga arbetsböcker och datakällor att åtgärdas även om den privata anslutningen återskapas. Om både den borttagna privata anslutningen och den återskapade privata anslutningen använder en anpassad adress, och adresserna är desamma, kommer arbetsböckerna och datakällorna att fortsätta att fungera efter borttagningen och återskapandet av den privata anslutningen.