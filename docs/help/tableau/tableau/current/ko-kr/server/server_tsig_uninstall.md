---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22fa0e4e90ed92b084636d3235c5e56fde5bbc14afc6257b452165bc5240160c
title: Tableau Server 독립 게이트웨이 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20c71cd318f279f3513d77f0f2b5e0da49e04c11879dc0180ec4379672e752c2
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 독립 게이트웨이 제거

이 항목에서는 Tableau Server 독립 게이트웨이 제거 프로세스를 안내합니다.

## 독립 게이트웨이 제거

독립 게이트웨이 제거는 2개 단계로 구성되는 프로세스입니다.

1. Tableau Server에서 TSM을 사용하여 독립 게이트웨이를 사용하지 않도록 설정합니다.
    
    Tableau Server에서 독립 게이트웨이를 사용하지 않으려면 초기 Tableau Server 노드 명령 프롬프트에서 다음 명령을 실행합니다.
    
    tsm topology external-services gateway disable
2. 독립 게이트웨이가 실행되고 있는 컴퓨터에서 업그레이드할 독립 게이트웨이 인스턴스를 제거합니다.
    
    Windows 컴퓨터에서 독립 게이트웨이를 제거하려면 설치 프로그램을 실행하고 제거를 선택합니다. 설치 프로그램이 완료되면 독립 게이트웨이가 제거된 것입니다.

독립 게이트웨이 인스턴스를 제거하려면 TSM을 사용하여 서버 클러스터에서 제거한 다음 Tableau Server가 완전히 재구성된 후 설치된 컴퓨터에서 독립 게이트웨이를 제거합니다. TSM을 사용하여 Tableau Server에서 인스턴스를 제거하면 TSM이 독립 게이트웨이 인스턴스로 더 이상 통신을 전송하지 않으므로 독립 게이트웨이에서 구성 변경을 인식할 수 없지만 독립 게이트웨이는 마지막으로 알려진 구성을 기반으로 계속해서 응답하고 Tableau Server는 이러한 응답을 계속 수신합니다. 실행 중인 컴퓨터에서도 독립 게이트웨이 인스턴스를 제거해야 합니다.