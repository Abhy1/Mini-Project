import time
import random

def simulate_login_attempts():
    username = "test_user"
    password_list = ["12345", "password", "admin123", "welcome", "test123"]
    
    print("Starting simulated login attempts...")
    for i in range(10):  # Simulate 10 login attempts
        attempted_password = random.choice(password_list)
        print(f"Attempt {i + 1}: Username: {username}, Password: {attempted_password}")
        
        # Simulate a failed login attempt
        if attempted_password != "correct_password":
            print("Login failed!")
        
        # Delay between attempts to mimic real-world activity
        time.sleep(random.uniform(0.5, 2))

    print("Simulation complete. All login attempts failed.")

# Run the simulation
if __name__ == "__main__":
    simulate_login_attempts()
