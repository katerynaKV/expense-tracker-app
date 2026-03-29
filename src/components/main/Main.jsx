import { Button, Flex, Heading, useDisclosure } from "@chakra-ui/react";
import { useContext } from "react";

import { GlobalContext } from "../../context/GlobalProvider";
import AddTransactionForm from "../add-transaction-form/AddTransactionForm";
import Summary from "../summary/Summary";
import TransactionsList from "../transactions-list/TransactionsList";

export default function Main() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { totalIncome, totalExpense, incomeTransactions, expenseTransactions } =
    useContext(GlobalContext);

  return (
    <Flex textAlign="center" flexDirection="column" pr="5" pl="5">
      <Flex alignItems="center" justifyContent="space-between" mt="12">
        <Heading
          color="blue.400"
          display={["none", "block", "block", "block", "block"]}
        >
          Expense Tracker
        </Heading>
        <Flex alignItems="center">
          <Button onClick={onOpen} bg="blue.300" color="black" ml="4">
            Add New Transaction
          </Button>
        </Flex>
      </Flex>

      <Summary totalExpense={totalExpense} totalIncome={totalIncome} />

      <Flex
        w="full"
        alignItems="flex-start"
        justifyContent="space-evenly"
        flexDir={["column", "column", "column", "row", "row"]}
      >
        <TransactionsList transactions={expenseTransactions} type="expense" />
        <TransactionsList transactions={incomeTransactions} type="income" />
      </Flex>

      <AddTransactionForm onClose={onClose} isOpen={isOpen} />
    </Flex>
  );
}
