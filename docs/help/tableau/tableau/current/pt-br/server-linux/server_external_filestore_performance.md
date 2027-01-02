---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88560c32654c8f3cf3b98eee4aa240750f15721232fa6f5bb9950f0104ec52cd
title: Considerações de desempenho para armazenamento de arquivos externo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aad910b9dbe011fbeb15865166b267e51f18966a3f50c81ecedae39b7fd2a143
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Considerações de desempenho para armazenamento de arquivos externo

Este tópico lista os fatores que devem ser considerados quando você tem o Armazenamento de arquivos externo para garantir um ótimo desempenho.

Neste cenário em que o Armazenamento de arquivos está configurado fora do Tableau Server, você está armazenando as extrações em um compartilhamento de rede. Isso significa que o Tableau Server acessará esses dados em toda a rede. Para garantir um ótimo desempenho, recomendamos o seguinte:

- Use o sistema de armazenamento corporativo para garantir a confiabilidade e o alto desempenho de acesso aos dados.
- O sistema de armazenamento suporta bastante leitura IOPS:
    - Use unidades de estado sólido. Se o uso de discos giratórios for a única opção, use o mais rápido e o maior número possível.
- A infraestrutura de rede suporta o seguinte:
    
    - No mínimo, 10 GB Ethernet para suportar transferências de dados de alta velocidade entre o Tableau Server e o sistema de armazenamento.
    - No máximo, 10 milissegundos de latência de armazenamento entre o Tableau Server e o sistema de armazenamento.
    
    As recomendações acima são baseadas nos testes realizados pela equipe do Tableau. Os requisitos e o desempenho podem variar. Recomendamos que você crie seus próprios benchmarks para avaliar o desempenho e determinar os requisitos de recursos.
    
    Ao criar benchmarks, considere o desempenho geral do Tableau Server com os tempos de cargamento da pasta de trabalho como uma das principais métricas. Isso é especialmente relevante para essa configuração, já que o Armazenamento de arquivos externo afeta principalmente as pastas de trabalho baseadas em extração.
    
    Você pode usar [Tabjolt](https://github.com/tableau/tabjolt) para criar seus benchmarks.

## Quem pode fazer isso

Os administradores do Tableau Server monitoram o desempenho do Tableau Server. No entanto, existem considerações de rede, hardware e armazenamento que podem precisar de acesso para fazer alterações de configuração nesses recursos. Você também pode optar por trabalhar com o seu administrador de rede para fazer alterações, se não tiver acesso a esses recursos.