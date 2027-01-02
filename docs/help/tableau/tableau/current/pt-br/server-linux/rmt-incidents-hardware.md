---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ebb8a6a502dff5a9f4edc301befa42bc0d18867d505c54ef59e23fc170bb1ca
title: Hardware
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9402ab646b3dc9a26acfc34b4a7c68084eb41bad24184f895ff236d2687dd80e
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de hardware

_Hardware_ Os incidentes monitoram o próprio servidor. Eles podem ser usados para ajudar a identificar problemas do servidor que podem afetar o desempenho do Tableau Server.

Você pode definir limites para os seguintes problemas:

- Utilização da CPU
- Memória disponível
- Uso de memória
- Espaço em disco livre

Os seguintes incidentes são configurados por padrão quando você instala um novo Resource Monitoring Tool do Tableau:

- Quando o espaço em disco disponível fica abaixo de 10 GB por 10 minutos ou mais, um incidente de aviso é registrado e, quando o disco disponível fica abaixo de 5 GB por 10 minutos ou mais, um incidente crítico é registrado.
- Quando a memória disponível fica abaixo de 8 GB por mais de 10 minutos, um incidente de aviso é registrado.
- Quando a utilização da CPU em todo o servidor é de 80% ou mais por 5 minutos, um incidente de aviso é registrado.

**Nota:** os incidentes relacionados à memória são configurados em múltiplos binários de bytes.

Configure limites usando a interface na Web do Servidor RMT ou atualizando o arquivo de configuração `config.json`.

Para definir os limites para incidentes de hardware, no menu **Admin**, selecione **Configuração** e acesse a guia **Incidentes**.

Para **Utilização da CPU**, defina o seguinte:

Para definir os limites para incidentes de hardware, no menu **Admin**, selecione **Configuração** e acesse a guia **Incidentes**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Processo</b></td><td>Obrigatório</td><td>O limite se aplica a todo o Tableau Server ou a um único processo conforme especificado.</td></tr><tr><td><b>Limite inicial</b></td><td>Obrigatório</td><td>A utilização da CPU deve exceder o valor especificado antes que um incidente seja criado e monitorado. Defina a porcentagem e a duração desse limite.</td></tr><tr><td><b>Limite final</b></td><td>Opcional</td><td>A utilização da CPU deve ficar abaixo do valor especificado antes que um incidente seja considerado resolvido.</td></tr></tbody></table>

Para **memória disponível**, defina o seguinte:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Limite inicial</b></td><td>Obrigatório</td><td>A memória disponível deve ficar abaixo do valor especificado antes que um incidente seja criado e monitorado. Defina a porcentagem e a duração desse limite.</td></tr><tr><td><b>Limite final</b></td><td>Opcional</td><td>A memória disponível deve ficar acima do valor especificado antes que um incidente seja considerado resolvido.</td></tr></tbody></table>

Para **Utilização da memória**, defina o seguinte:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Processo</b></td><td>Obrigatório</td><td>O limite se aplica a todo o Tableau Server ou a um único processo conforme especificado.</td></tr><tr><td><b>Limite inicial</b></td><td>Obrigatório</td><td>A utilização da memória deve ser igual ao valor especificado antes que um incidente seja criado e monitorado. Defina a porcentagem e a duração desse limite.</td></tr><tr><td><b>Limite final</b></td><td>Opcional</td><td>A utilização da memória deve ficar abaixo do valor especificado antes que um incidente seja considerado resolvido.</td></tr></tbody></table>

Para **espaço em disco livre**, defina o seguinte:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Limite inicial</b></td><td>Obrigatório</td><td>O espaço em disco livre deve ficar abaixo do valor especificado antes que um incidente seja criado e monitorado. Defina a porcentagem e a duração desse limite.</td></tr><tr><td><b>Limite final</b></td><td>Opcional</td><td>O espaço em disco livre deve ficar acima do valor especificado antes que um incidente seja considerado resolvido.</td></tr></tbody></table>

Para **Tamanho da fila em disco**, defina o seguinte:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chave</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><b>Gravidade</b></td><td>Obrigatório</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>.</p></td></tr><tr><td><b>Limite inicial</b></td><td>Obrigatório</td><td>O tamanho da fila em disco deve ser igual ao valor especificado antes que um incidente seja criado e monitorado. Defina a porcentagem e a duração desse limite.</td></tr><tr><td><b>Limite final</b></td><td>Opcional</td><td>O tamanho da fila em disco deve ficar abaixo do valor especificado antes que um incidente seja considerado resolvido.</td></tr></tbody></table>

Um trecho do exemplo de `config.json` definindo dois incidentes de hardware:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DiskSpaceAvailableKB",  
          "severity":  "warning",  
          "threshold":  1048576  
        },  
        {  
          "counter":  "ProcessorTimePercent",  
          "severity":  "warning",  
          "threshold":  0.95,  
          "thresholdDuration":  300000,  
          "endThreshold":  0.90,  
          "endThresholdDuration":  5000  
        }  
      ]  
    }  
  }  
}
```

- O incidente **DiskSpaceAvailableKB** acionará um aviso quando o espaço em disco disponível ficar abaixo de 10 GB.
- O incidente **ProcessorTimePercent** acionará um aviso assim que a CPU tiver pelo menos 95% de utilização por mais de 5 minutos. O incidente será considerado resolvido após a utilização da CPU abaixo, de 90% para 5 segundos.

As configurações padrão podem ou não atender aos requisitos, e podem ser alteradas com base no seu ambiente. Como exemplo, para um ambiente, cujo identificador era “staging-environment”, acionar um aviso quando o espaço em disco disponível ficar abaixo de 2 GB, a configuração teria a seguinte aparência:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
        "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DiskSpaceAvailableKB",  
              "severity":  "warning",  
              "threshold":  2097152  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Chave</th><th>Tipo de dados</th><th>Obrigatório?</th><th>Descrição</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>Cadeia de caracteres</td><td>Obrigatório</td><td><p>O identificador do incidente de hardware a ser monitorado. As opções disponíveis são:</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>Cadeia de caracteres</td><td>Opcional</td><td><p>Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-index-incidents.htm#incident-severity-levels">Nível de severidade do incidente</a>. Valor padrão: <code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>Número</td><td>Obrigatório</td><td>O limite que deve ser excedido antes que um incidente seja monitorado.</td></tr><tr><td><code>thresholdDuration</code></td><td>Número</td><td>Opcional</td><td>A quantidade de tempo em milissegundos para monitorar a situação antes de acionar um incidente. Se não especificado, um incidente será acionado assim que o <code>threshold</code> for alcançado.</td></tr><tr><td><code>endThreshold</code></td><td>Número</td><td>Opcional</td><td>O limite que deve ser excedido antes que um incidente seja considerado resolvido.</td></tr><tr><td>endThresholdDuration</td><td>Número</td><td>Opcional</td><td>A quantidade de tempo em milissegundos para monitorar a situação antes de concluir um incidente. Se não especificado, um incidente será resolvido assim que o <code>endThreshold</code> for alcançado. Se <code>endThreshold</code> não estiver definido, <code>threshold</code> será usado.</td></tr></tbody></table>

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.