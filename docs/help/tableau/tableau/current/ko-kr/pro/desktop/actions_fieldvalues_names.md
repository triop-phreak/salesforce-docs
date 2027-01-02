---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4d8431aee9ac973947efbc90e0a2cb83b6799f37ea1db19c3e330837a4940e1
title: 동작 이름에 필드 및 필터 값 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a430199fa5a2a8400a568139dcbecb9f4354ec707ce0e21b667cdd4491dafab
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동작 이름에 필드 및 필터 값 사용

URL에 필드, 매개 변수 및 필터 값을 사용하는 것 외에도 동작 이름에 이 정보를 변수로 사용할 수 있습니다. 동작 이름은 메뉴를 사용하여 동작을 열 때 상황에 맞는 메뉴에 표시됩니다. 이름에 필드 및 필터 변수를 사용하면 선택한 마크와 관련된 동작을 만드는 데 유용합니다. 부동산 정보를 표시하는 뷰에서는 온라인 URL 동작에 '<Address>의 위성 이미지 표시'라는 이름을 지정할 수 있습니다. 특정 마크를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하면 <Address> 태그가 해당 마크와 연결된 위치 값으로 바뀝니다.

1. 동작 추가 대화 상자에 동작 이름의 입력을 시작합니다.
2. 필드 또는 필터 값을 삽입하려는 위치에 커서를 놓습니다.
3. 텍스트 상자 오른쪽에 있는 화살표를 클릭하고 변수로 추가할 필드 또는 필터를 선택합니다. 필드 또는 필터 이름이 꺾쇠 괄호 사이에 추가됩니다.
    
    ![메뉴에 URL 동작에 대한 다양한 옵션이 표시되어 있으며 '배송 형태'가 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/parameter4.png)
    
    다음은 도구 설명 메뉴에서 실행되는 동작에 대한 완성된 예입니다.
    
    ![하이퍼링크가 하이라이트된 도구 설명](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/action_name.png)