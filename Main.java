import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        try (Scanner sc = new Scanner(System.in)) {

            BankAccount account = new BankAccount(0);

            System.out.print("Enter deposit amount: ");
            account.deposit(sc.nextDouble());

            System.out.print("Enter withdraw amount: ");
            double w = sc.nextDouble();

            if (account.withdraw(w))
                System.out.println("Withdrawal successful");
            else
                System.out.println("Insufficient balance");

            System.out.println("Final Balance: " + account.getBalance());
        }
    }
}
