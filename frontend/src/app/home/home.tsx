import { useState } from "react";
import { useNavigate } from "react-router";
import { useAllPollTaskList } from "@/api/conversation";
import ScrollContainer from "@/components/valuecell/scroll/scroll-container";
import { HOME_STOCK_SHOW } from "@/constants/stock";
import { agentSuggestions } from "@/mock/agent-data";
import ChatInputArea from "../agent/components/chat-conversation/chat-input-area";
import {
  AgentSuggestionsList,
  AgentTaskCards,
  SparklineStockList,
} from "./components";
import { useSparklineStocks } from "./hooks/use-sparkline-stocks";
import { useI18n } from "@/hooks/use-i18n";

function Home() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>("");
  const { t } = useI18n();

  const { data: allPollTaskList } = useAllPollTaskList();
  const { sparklineStocks } = useSparklineStocks(HOME_STOCK_SHOW);

  const handleAgentClick = (agentId: string) => {
    navigate(`/agent/${agentId}`);
  };

  return (
    <div className="flex h-full min-w-[800px] flex-col gap-3">
      <SparklineStockList stocks={sparklineStocks} />

      {allPollTaskList && allPollTaskList.length > 0 ? (
        <section className="flex flex-1 flex-col items-center justify-between gap-4 overflow-hidden">
          <ScrollContainer className="w-full">
            <AgentTaskCards tasks={allPollTaskList} />
          </ScrollContainer>

          <ChatInputArea
            className="w-full"
            value={inputValue}
            onChange={(value) => setInputValue(value)}
            onSend={() =>
              navigate("/agent/ValueCellAgent", {
                state: {
                  inputValue,
                },
              })
            }
          />
        </section>
      ) : (
        <section className="flex w-full flex-1 flex-col items-center justify-center gap-8 overflow-hidden rounded-lg bg-white py-8">
          <div className="space-y-4 text-center text-gray-950">
            <h1 className="font-medium text-3xl">
              {t("home.hello_investor")}
            </h1>
            <p>{t("home.analyze_stock_info")}</p>
          </div>

          <ChatInputArea
            className="w-3/4 max-w-[800px]"
            value={inputValue}
            onChange={(value) => setInputValue(value)}
            onSend={() =>
              navigate("/agent/ValueCellAgent", {
                state: {
                  inputValue,
                },
              })
            }
          />

          <AgentSuggestionsList
            suggestions={agentSuggestions.map((suggestion) => ({
              ...suggestion,
              onClick: () => handleAgentClick(suggestion.id),
            }))}
          />
        </section>
      )}
    </div>
  );
}

export default Home;
