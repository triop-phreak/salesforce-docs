---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39426e40e9246311c6c08ad7385b2665489a4f5835795b7a18f5191fb2f29a84
title: 오프라인으로 Tableau Server 비활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/deactivate_off.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/deactivate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64a53b0067d0b4f73e2dcbaeed1ecad304a71db2d0717220c781949b02f76e4f
description: Deactivate Tableau Server offline using a second internet-connected computer.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 오프라인으로 Tableau Server 비활성화

Tableau Server에서 인터넷에 액세스할 수 없는 경우 이 항목의 지침을 사용하여 Tableau Server를 비활성화할 수 있습니다. 이 활성화 프로세스를 완료하려면 인터넷에 액세스할 수 있는 두 번째 컴퓨터가 필요합니다.

**참고:** Tableau Server 배포에서 ATR 서비스를 사용하는 경우 지금은 Tableau Server 2023.1.0 이상을 비활성화할 수 없습니다. 자세한 내용은 [Tableau Server 2023.1+: ATR을 통한 오프라인 라이선스 비활성화를 사용할 수 없음](https://help.salesforce.com/s/articleView?id=001534333&type=1) 기술 자료를 참조하십시오.

1. Tableau Server 초기 노드에서 오프라인 비활성화 파일을 저장할 디렉터리를 만듭니다. 비활성화 파일은 다음 단계에서 만듭니다.
2. Tableau 관리자 계정을 사용하여 TSM에 로그인한 후 다음 명령을 실행합니다.
    
    `tsm licenses get-offline-deactivation-file -k <productkey> -o <deactivation-file-directory>`
3. 이전 명령에서 지정한 비활성화 파일 디렉터리의 `TableauOfflineDeactivationRequest.tlq` 파일을 인터넷에 연결된 신뢰할 수 있는 컴퓨터로 이동합니다.
4. 인터넷에 연결된 신뢰할 수 있는 컴퓨터에서 웹 브라우저를 열고 Tableau [제품 활성화](http://www.tableau.com/ko-kr/support/drivers/activation) 페이지를 방문합니다. 해당 페이지의 지침에 따라 `TableauOfflineDeactivationRequest.tlq` 파일을 제출합니다.
    
    **참고:** 이 프로세스는 Microsoft Edge 브라우저에서 작동하지 않습니다.
5. 메시지가 표시되면 **제품 활성화** 페이지에서 제품 키 반환 파일(`return.tlr`)을 저장합니다.
6. 제품 키 반환 파일(`return.tlr`)을 인터넷에 연결된 신뢰할 수 있는 컴퓨터에서 라이선스 서버 서비스를 실행하는 Tableau Server 초기 노드로 이동합니다.
7. Tableau 관리자 계정을 사용하여 TSM에 로그인한 후 다음 명령을 실행합니다.
    
    `tsm licenses deactivate -f <path-to-license-key-return-file>`
    
    `tsm restart`
    
    **참고**: `tsm restart` 단계는 서버에 하나 이상의 유효한 라이선스가 있는 경우에만 적용됩니다. 모든 라이선스가 비활성화된 후에는 Tableau Server를 시작할 수 없으며 tsm restart를 실행하면 서버가 성능 저하 상태로 유지됩니다.