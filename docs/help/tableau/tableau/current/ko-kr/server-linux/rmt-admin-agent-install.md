---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11e2a8fed87b3be60a14311d8623e6ef026fda2ebbcaa88c42c3068313e6d02f
title: 웹 인터페이스를 사용하여 에이전트 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2adb42ad6379760506065d28cc976e12a3acc0f49df63dbedf1c922ad553c4dc
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹 인터페이스를 사용하여 에이전트 설치

에이전트는 최소한의 서버 리소스를 사용하고 데이터를 Resource Monitoring Tool 서버(RMT 서버)로 보내는 경량 프로세스입니다. 각 Tableau Server 노드에 Resource Monitoring Tool 에이전트를 설치합니다. 에이전트를 설치하고 등록하려면 에이전트 부트스트랩 구성 파일을 다운로드하여 Resource Monitoring Tool 에이전트 노드에서 액세스할 수 있는 위치에 저장합니다.

웹 인터페이스를 통한 설치는 현재 Windows 설치에서만 지원됩니다. Linux에 설치하려면 [명령줄을 사용하여 에이전트 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-agent-install-cli.htm)를 참조하십시오.

**참고**: 버전 2026.3.4부터 Windows 설치 프로그램의 업데이트로 인해 설치 워크플로우가 다소 변경되었습니다.

## 설치 전 수행할 작업

- 부트스트랩 파일을 다운로드합니다. **부트스트랩 파일은 다운로드 후 24시간 동안만 유효합니다. 사용하는 부트스트랩 파일이 24시간이 지난 경우 부트스트랩 파일을 다시 생성해야 합니다.**
- https 끝점 및 RabbitMQ 둘 모두를 통해 통신해야 에이전트 등록이 완료됩니다. 포트 443과 5672가 이러한 통신에 대해 열려 있는지 확인하십시오.

## 에이전트 부트스트랩 파일을 다운로드하는 단계

아직 RMT 서버에서 부트스트랩 파일을 다운로드하지 않은 경우 다음 단계를 사용합니다.

1. RMT 서버의 웹 인터페이스(_https://<hostname>_)를 사용하여 Admin 메뉴에서 Environments를 선택합니다.
2. 부트스트랩 파일은 홈페이지의 환경 개요 탭에서 직접 다운로드할 수 있습니다.
    
    **참고:** RMT 서버 설치의 일부로 환경을 만들지 않은 경우 [웹 인터페이스를 사용하여 RMT 서버 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-master-install.htm) 항목에 설명된 12~15단계를 따릅니다.
3. 부트스트랩 구성 파일을 Resource Monitoring Tool 에이전트를 설치할 Tableau Server 노드에서 액세스할 수 있는 위치에 저장합니다.

## 에이전트를 설치하는 단계

웹 인터페이스를 통한 설치는 현재 [Windows 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-agent-install.htm#steps-to-install-agent)에서만 지원됩니다. Linux에 설치하려면 [명령줄을 사용하여 에이전트 설치](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-agent-install-cli.htm)를 참조하십시오.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 설치하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할

## 다음 단계

[Resource Monitoring Tool 서버 구성](https://help.tableau.com/current/server-linux/ko-kr/rmt-config-configGui.htm#post-install-config)