
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEvent = async (ability: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `웹소설 '폐급 에스퍼에 빙의했다' 세계관에서 랜덤 이벤트 1개를 발생시켜줘. 
      주인공은 '${ability}' 능력을 가졌고, S급 가이드 3인방(이현우, 백하준, 신재하) 중 한 명과 엮이는 코믹하고 아찔한 상황이어야 해. 
      형식: JSON { "title": "이벤트명", "content": "내용", "guide": "등장가이드이름" }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            guide: { type: Type.STRING },
          },
          required: ["title", "content", "guide"],
        },
      },
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Event generation failed", error);
    return { title: "돌발 상황!", content: "가이드들이 당신을 무시하며 지나갑니다. 가이딩 수치가 더 떨어졌습니다.", guide: "전원" };
  }
};

export const generateReviews = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "웹소설 '폐급 에스퍼에 빙의했다'의 독자 반응(리뷰)을 5개 만들어줘. 코믹하고 주접떠는 말투여야 함. 한국어로.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              user: { type: Type.STRING },
              comment: { type: Type.STRING },
              stars: { type: Type.NUMBER }
            },
            required: ["user", "comment", "stars"]
          }
        },
      },
    });
    return JSON.parse(response.text);
  } catch (error) {
    return [
      { user: "빙의자1", comment: "이 주인공 진짜 폐급인데 매력있네 ㅋㅋㅋ", stars: 5 },
      { user: "가이드버스진심녀", comment: "가이드들이 주인공 극혐하는데 가이딩하면 좋아죽는거 실화냐고", stars: 5 }
    ];
  }
};
