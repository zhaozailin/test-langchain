import { ChatOpenAI } from "@langchain/openai";

// siliconflow 提供 OpenAI 兼容接口，所以用 ChatOpenAI + 修改 baseURL
const model = new ChatOpenAI({
  model: "Qwen/Qwen3-8B",
  apiKey: "sk-qdvtphjorbolkdukelvpckclbgzsopbaabqgtrahcpjmphis",
  configuration: {
    baseURL: "https://api.siliconflow.cn/v1",
  },
});

try {
  const response = await model.invoke("你是什么");
  console.log(response.content);
} catch (error) {
  console.error("Error:", error.message);
}
