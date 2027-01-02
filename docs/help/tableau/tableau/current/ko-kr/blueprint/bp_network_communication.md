---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c45e940b7f07df9750ba1da9ed801c191840cd8bbd0b781728d4c56818d94d36
title: 네트워크 커뮤니케이션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6ce6b7a7070d68a527c440ceefa1b88b004bca2ebdda25d54808ee4c425c4e0
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 네트워크 커뮤니케이션

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

## Tableau Server

Tableau Server에는 다음과 같은 세 가지 주요 네트워크 인터페이스가 있습니다.

- 클라이언트에서 Tableau Server로: 클라이언트는 웹 브라우저, Tableau Mobile, Tableau Desktop, Tableau Prep Builder 또는 TSM([Windows](https://help.tableau.com/current/server/ko-kr/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/tsm.htm)) 및 tabcmd([Windows](https://help.tableau.com/current/server/ko-kr/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/tabcmd.htm)) 유틸리티일 수 있습니다.
- Tableau Server에서 데이터베이스로: 데이터 추출을 새로 고치거나 라이브 데이터베이스 연결을 처리하려면 Tableau Server가 데이터베이스와 통신해야 합니다.
- 서버 구성 요소 통신: 이는 분산 배포에만 적용됩니다.

Tableau Server에 대한 안전한 액세스가 보장되고, 서버와 Tableau 클라이언트 사이에서 전달되는 민감한 정보가 네트워크에서 보호되도록 SSL을 구성해야 합니다. 자세한 내용은 네트워크 보안([Windows](https://help.tableau.com/current/server/ko-kr/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/security_net.htm)) 및 포트([Windows](https://help.tableau.com/current/server/ko-kr/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/ports.htm))를 참조하십시오. 업계 표준 참조 아키텍처에 대한 SSL 구성 예제를 검토하려면 Tableau Server 엔터프라이즈 배포 가이드의 6부에서 [6부 - 설치 후 구성](https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_part6.htm)을 참조하십시오.

### 보안 온프레미스 서버

게시/탐색 권한이 있는 사용자가 액세스하면 안 되는 Tableau Server 리소스에 연결하는 것을 막으려면 다음 단계를 완료하여 온프레미스 서버를 구성하고 안전하게 보호하십시오.

1. PostgreSQL 사용자 계정을 만듭니다.
2. 이름을 tbladminviews로 지정합니다.
3. 관리자 뷰에 대한 최소 권한을 선택합니다.
4. tblwgadmin 대신 tbladminviews를 사용하도록 관리자 뷰 통합 문서 템플릿을 변경합니다.
5. 개인(라우팅 불가) IP 주소를 거부하는 연결 IP 정책 추가합니다.
    
    1. 연결 IP 기본 규칙을 허용으로 변경
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. 개인(라우팅 불가) IP 주소 거부
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

Tableau Cloud와의 모든 통신은 데이터의 안전한 전송을 위해 SSL을 사용하여 암호화됩니다. 클라이언트에는 웹 브라우저, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile, [tabcmd 유틸리티](https://help.tableau.com/current/online/ko-kr/tabcmd_cmd.htm) 등이 있습니다. Tableau Cloud는 TLS 1.2 이상을 지원합니다. 여러 암호화 기술은 브라우저에서 서버 계층, 리포지토리로의 보안 그리고 그 반대 방향으로의 보안을 보장합니다. 또한 Tableau는 스푸핑, 하이잭 및 SQL 삽입 공격을 방지하는 많은 기본 보안 메커니즘을 사용하며, 매월 업데이트를 통해 새로운 위협을 적극적으로 테스트하고 이에 대응합니다.