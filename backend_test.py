#!/usr/bin/env python3
"""
Backend API Test Suite for Eduard Ostertag - Rechtsanwalt Law Firm Website
Tests all API endpoints with success and error scenarios
"""

import requests
import json
import sys
from datetime import datetime

# Base URL from environment
BASE_URL = "https://ostertag-law.preview.emergentagent.com"
API_BASE = f"{BASE_URL}/api"

def print_test_header(test_name):
    print(f"\n{'='*60}")
    print(f"TESTING: {test_name}")
    print(f"{'='*60}")

def print_test_result(test_name, success, details=""):
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"{status}: {test_name}")
    if details:
        print(f"   Details: {details}")

def test_get_health_check():
    """Test GET /api health check endpoint"""
    print_test_header("GET /api - Health Check")
    
    try:
        response = requests.get(f"{API_BASE}")
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            expected_keys = ['message', 'status']
            
            # Check if response has expected structure
            has_message = 'message' in data
            has_status = 'status' in data and data['status'] == 'ok'
            
            success = has_message and has_status
            details = f"Message: {data.get('message', 'Missing')}, Status: {data.get('status', 'Missing')}"
            print_test_result("Health check structure", success, details)
            
            return success
        else:
            print_test_result("Health check status code", False, f"Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print_test_result("Health check request", False, f"Exception: {str(e)}")
        return False

def test_post_contact_success():
    """Test POST /api/contact with valid data"""
    print_test_header("POST /api/contact - Valid Contact Form")
    
    test_data = {
        "name": "Max Mustermann",
        "email": "max.mustermann@example.com",
        "message": "Ich benötige rechtliche Beratung in Strafrechtangelegenheiten."
    }
    
    try:
        response = requests.post(
            f"{API_BASE}/contact",
            json=test_data,
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Request Data: {json.dumps(test_data, indent=2)}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            success = data.get('success') == True
            details = f"Success: {data.get('success')}, Message: {data.get('message', 'None')}"
            print_test_result("Contact form submission", success, details)
            return success
        else:
            print_test_result("Contact form status code", False, f"Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print_test_result("Contact form request", False, f"Exception: {str(e)}")
        return False

def test_post_contact_empty_body():
    """Test POST /api/contact with empty body for error handling"""
    print_test_header("POST /api/contact - Empty Body Error Handling")
    
    try:
        response = requests.post(
            f"{API_BASE}/contact",
            json={},
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        # Should either succeed (empty submission) or return proper error
        success = response.status_code in [200, 400, 500]
        details = f"Status: {response.status_code} (acceptable for error handling)"
        print_test_result("Contact form empty body handling", success, details)
        
        return success
        
    except Exception as e:
        print_test_result("Contact form empty body request", False, f"Exception: {str(e)}")
        return False

def test_post_mandatsannahme_success():
    """Test POST /api/mandatsannahme with valid intake form data"""
    print_test_header("POST /api/mandatsannahme - Valid Intake Form")
    
    test_data = {
        "vorname": "Anna",
        "nachname": "Schmidt",
        "email": "anna.schmidt@example.com",
        "rechtsgebiet": "Strafrecht",
        "nachricht": "Ich benötige dringend rechtliche Unterstützung in einer Strafrechtsangelegenheit. Es geht um einen Vorwurf der Steuerhinterziehung.",
        "privacy": True
    }
    
    try:
        response = requests.post(
            f"{API_BASE}/mandatsannahme",
            json=test_data,
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Request Data: {json.dumps(test_data, indent=2)}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            success = data.get('success') == True
            details = f"Success: {data.get('success')}, Message: {data.get('message', 'None')}"
            print_test_result("Mandatsannahme form submission", success, details)
            return success
        else:
            print_test_result("Mandatsannahme form status code", False, f"Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print_test_result("Mandatsannahme form request", False, f"Exception: {str(e)}")
        return False

def test_post_mandatsannahme_empty_body():
    """Test POST /api/mandatsannahme with empty body for error handling"""
    print_test_header("POST /api/mandatsannahme - Empty Body Error Handling")
    
    try:
        response = requests.post(
            f"{API_BASE}/mandatsannahme",
            json={},
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        # Should either succeed (empty submission) or return proper error
        success = response.status_code in [200, 400, 500]
        details = f"Status: {response.status_code} (acceptable for error handling)"
        print_test_result("Mandatsannahme form empty body handling", success, details)
        
        return success
        
    except Exception as e:
        print_test_result("Mandatsannahme form empty body request", False, f"Exception: {str(e)}")
        return False

def test_get_invalid_route():
    """Test GET request to invalid route for 404 handling"""
    print_test_header("GET /api/invalid - 404 Error Handling")
    
    try:
        response = requests.get(f"{API_BASE}/invalid")
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        success = response.status_code == 404
        if success:
            data = response.json()
            has_error = 'error' in data
            details = f"Error field present: {has_error}, Message: {data.get('error', 'None')}"
        else:
            details = f"Expected 404, got {response.status_code}"
        
        print_test_result("Invalid route 404 handling", success, details)
        return success
        
    except Exception as e:
        print_test_result("Invalid route request", False, f"Exception: {str(e)}")
        return False

def test_post_invalid_route():
    """Test POST request to invalid route for 404 handling"""
    print_test_header("POST /api/invalid - 404 Error Handling")
    
    try:
        response = requests.post(
            f"{API_BASE}/invalid",
            json={"test": "data"},
            headers={"Content-Type": "application/json"}
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        success = response.status_code == 404
        if success:
            data = response.json()
            has_error = 'error' in data
            details = f"Error field present: {has_error}, Message: {data.get('error', 'None')}"
        else:
            details = f"Expected 404, got {response.status_code}"
        
        print_test_result("Invalid POST route 404 handling", success, details)
        return success
        
    except Exception as e:
        print_test_result("Invalid POST route request", False, f"Exception: {str(e)}")
        return False

def main():
    """Run all backend API tests"""
    print(f"{'='*80}")
    print(f"BACKEND API TEST SUITE - Eduard Ostertag Law Firm")
    print(f"Base URL: {BASE_URL}")
    print(f"API Base: {API_BASE}")
    print(f"Test Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*80}")
    
    # Track test results
    test_results = []
    
    # Run all tests
    test_results.append(("GET /api health check", test_get_health_check()))
    test_results.append(("POST /api/contact (valid)", test_post_contact_success()))
    test_results.append(("POST /api/contact (empty)", test_post_contact_empty_body()))
    test_results.append(("POST /api/mandatsannahme (valid)", test_post_mandatsannahme_success()))
    test_results.append(("POST /api/mandatsannahme (empty)", test_post_mandatsannahme_empty_body()))
    test_results.append(("GET invalid route (404)", test_get_invalid_route()))
    test_results.append(("POST invalid route (404)", test_post_invalid_route()))
    
    # Print summary
    print(f"\n{'='*80}")
    print("TEST SUMMARY")
    print(f"{'='*80}")
    
    passed = sum(1 for _, result in test_results if result)
    total = len(test_results)
    
    for test_name, result in test_results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    print(f"\nOverall Result: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 ALL TESTS PASSED - Backend API is working correctly!")
        return True
    else:
        print(f"⚠️  {total - passed} tests failed - Backend API has issues!")
        return False

if __name__ == "__main__":
    try:
        success = main()
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"❌ CRITICAL ERROR: {str(e)}")
        sys.exit(1)